import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRightIcon, DashboardIcon, DownloadIcon, LockClosedIcon } from '@radix-ui/react-icons';
import { totp } from './totp';
import styles from './Tools.module.scss';

function YoutubeDownloader() {
    return (
        <form className={styles.form} action={`${import.meta.env.VITE_TOOLS_API_URL ?? 'https://tools-api.amayakuro.com'}/download`} method="post">
            <label htmlFor="youtube-url">YouTube URL</label>
            <p id="youtube-hint">Paste a video link. Playlists and live streams aren’t supported.</p>
            <input id="youtube-url" name="url" type="url" placeholder="https://www.youtube.com/watch?v=…" aria-describedby="youtube-hint" autoCapitalize="none" spellCheck={false} required />
            <button className={styles.primary} type="submit">Download MP4</button>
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
    const path = window.location.pathname.replace(/\/$/, '');
    const active = tools.find(({ id }) => path === `/tools/${id}`);
    const isIndex = path === '/tools';
    const title = active?.title ?? (isIndex ? 'Tools' : 'Tool not found');

    useEffect(() => {
        document.title = `${title} | Amaya Kuro`;
    }, [title]);

    return (
        <main className={styles.page}>
            <nav aria-label="Tools" className={styles.nav}>
                <a href="/tools" aria-current={isIndex ? 'page' : undefined}>
                    <DashboardIcon aria-hidden="true" />All tools
                </a>
                {tools.map(({ id, title, Icon }) => (
                    <a key={id} href={`/tools/${id}`} aria-current={active?.id === id ? 'page' : undefined}>
                        <Icon aria-hidden="true" />{title}
                    </a>
                ))}
            </nav>
            <div className={active ? styles.detail : undefined}>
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
                            <a className={styles.card} href={`/tools/${id}`} key={id}>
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
