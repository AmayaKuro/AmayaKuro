import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { ArrowRightIcon, DashboardIcon, DownloadIcon, LockClosedIcon } from '@radix-ui/react-icons';
import { totp } from './totp';
import styles from './Tools.module.scss';

function YoutubeDownloader() {
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const pending = useRef<AbortController | null>(null);
    useEffect(() => () => pending.current?.abort(), []);

    async function download(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (pending.current) return;
        const url = new URL(String(new FormData(event.currentTarget).get('url')));
        const id = url.host === 'youtu.be' ? url.pathname.slice(1)
            : ['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.host) && url.pathname === '/watch'
                ? url.searchParams.get('v') : null;
        if (url.protocol !== 'https:' || !id || !/^[\w-]{11}$/.test(id)) {
            setError('Enter a YouTube watch link or a youtu.be link.');
            return;
        }
        const controller = new AbortController();
        pending.current = controller;
        setBusy(true);
        setError('');
        try {
            const response = await fetch(`${import.meta.env.VITE_TOOLS_API_URL ?? 'https://tools-api.amayakuro.com'}/download`, {
                method: 'POST',
                body: new URLSearchParams({ url: `https://www.youtube.com/watch?v=${id}` }),
                signal: controller.signal,
                redirect: 'error',
            });
            if (!response.ok) {
                setError(response.status === 422 ? 'Video unavailable or over the download limits.' :
                    `Download failed (${response.status}). Check the video link or try again later.`);
                return;
            }
            const file = await response.blob();
            if (!file.size || file.type !== 'video/mp4') {
                setError('The service did not return an MP4. Please try again.');
                return;
            }
            const link = document.createElement('a');
            link.href = URL.createObjectURL(file);
            link.download = `${id}.mp4`;
            link.click();
            window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
        } catch {
            if (!controller.signal.aborted) setError('Could not reach the download service. Please try again.');
        } finally {
            pending.current = null;
            setBusy(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={download}>
            <label htmlFor="youtube-url">YouTube URL</label>
            <p id="youtube-hint">Paste a video link. Playlists and live streams aren’t supported.</p>
            <input id="youtube-url" name="url" type="url" placeholder="https://www.youtube.com/watch?v=…" aria-describedby="youtube-hint youtube-error" autoCapitalize="none" spellCheck={false} required readOnly={busy} onChange={() => setError('')} />
            <button className={styles.primary} type="submit" disabled={busy}>{busy ? 'Preparing MP4…' : 'Download MP4'}</button>
            <p className={styles.error} id="youtube-error" role="alert">{error}</p>
        </form>
    );
}

function TotpGenerator() {
    const [result, setResult] = useState<{ code: string; expiresAt: number }>();
    const [message, setMessage] = useState('');
    const [invalid, setInvalid] = useState(false);
    useEffect(() => {
        if (!result) return;
        const timer = window.setTimeout(() => {
            setResult(undefined);
            setMessage('This code expired. Generate a new one.');
        }, Math.max(0, result.expiresAt - Date.now()));
        return () => window.clearTimeout(timer);
    }, [result]);
    async function generate(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const secret = String(new FormData(event.currentTarget).get('key'));
        const time = Date.now();
        setResult(undefined);
        setMessage('');
        setInvalid(false);
        try {
            const code = await totp(secret, time);
            setResult({ code, expiresAt: (Math.floor(time / 30_000) + 1) * 30_000 });
        } catch (error) {
            const invalidKey = error instanceof Error && error.message === 'Enter a valid Base32 secret.';
            setInvalid(invalidKey);
            setMessage(invalidKey ? error.message : 'Could not generate a code.');
        }
    }
    async function copy() {
        if (!result) return;
        if (Date.now() >= result.expiresAt) {
            setResult(undefined);
            setMessage('This code expired. Generate a new one.');
            return;
        }
        try {
            await navigator.clipboard.writeText(result.code);
            setMessage('Code copied.');
        } catch {
            setMessage('Could not copy the code. Select and copy it manually.');
        }
    }
    return (
        <form className={styles.form} onSubmit={generate}>
            <label htmlFor="totp-key">Base32 secret</label>
            <p id="totp-hint">Use the setup key from your authenticator enrollment. It stays in this browser.</p>
            <input id="totp-key" name="key" type="password" autoComplete="off" spellCheck={false} required aria-invalid={invalid || undefined} aria-describedby="totp-hint totp-message" onChange={() => { setResult(undefined); setMessage(''); setInvalid(false); }} />
            <button className={styles.primary} type="submit">Generate OTP</button>
            <output className={styles.result} aria-live="polite">
                {result && <><span>One-time code</span><code>{result.code}</code></>}
            </output>
            {result && <button className={styles.copy} type="button" onClick={copy}>Copy code</button>}
            <p id="totp-message" role="status" className={invalid ? styles.error : undefined}>{message}</p>
        </form>
    );
}

const tools = [
    { id: 'youtube', title: 'YouTube downloader', category: 'Video', description: 'Save a YouTube video as an MP4.', Icon: DownloadIcon, Tool: YoutubeDownloader },
    { id: 'totp', title: 'TOTP generator', category: 'Security', description: 'Generate a six-digit, time-based one-time code.', Icon: LockClosedIcon, Tool: TotpGenerator },
];

export default function Tools() {
    const [pathname, setPath] = useState(window.location.pathname);
    const path = pathname.replace(/\/$/, '');
    const active = tools.find(({ id }) => path === `/tools/${id}`);
    const isIndex = path === '/tools';
    const title = active?.title ?? (isIndex ? 'Tools' : 'Tool not found');

    useEffect(() => {
        const sync = () => setPath(window.location.pathname);
        window.addEventListener('popstate', sync);
        return () => window.removeEventListener('popstate', sync);
    }, []);

    function navigate(event: MouseEvent<HTMLAnchorElement>) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const next = event.currentTarget.pathname;
        if (next === path) return;
        window.history.pushState(null, '', next);
        setPath(next);
        window.scrollTo(0, 0);
    }

    useEffect(() => {
        document.title = `${title} | Amaya Kuro`;
    }, [title]);

    return (
        <main className={styles.page}>
            <nav aria-label="Tools" className={styles.nav}>
                <a href="/tools" onClick={navigate} aria-current={isIndex ? 'page' : undefined}>
                    <DashboardIcon aria-hidden="true" />All tools
                </a>
                {tools.map(({ id, title, Icon }) => (
                    <a key={id} href={`/tools/${id}`} onClick={navigate} aria-current={active?.id === id ? 'page' : undefined}>
                        <Icon aria-hidden="true" />{title}
                    </a>
                ))}
            </nav>
            <div key={path} className={active ? `${styles.content} ${styles.detail}` : styles.content}>
                <div className={styles.intro}>
                    <p className={styles.eyebrow}>{active?.category ?? 'Utility collection'}</p>
                    <h1 className="PrettyTitle">{title}</h1>
                    <p>{active?.description ?? (isIndex ? 'Choose a tool to get started.' : 'Try one of the tools below.')}</p>
                </div>
                {active ? (
                    <div className={styles.card}><active.Tool /></div>
                ) : (
                    <div className={styles.grid}>
                        {tools.map(({ id, title, category, description, Icon }) => (
                            <a className={styles.card} href={`/tools/${id}`} key={id} onClick={navigate}>
                                <div className={styles.cardMeta}>
                                    <Icon aria-hidden="true" />{category}<ArrowRightIcon aria-hidden="true" />
                                </div>
                                <h2>{title}</h2>
                                <p>{description}</p>
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
