import { useState, type FormEvent } from 'react';
import { totp } from './totp';

function YoutubeDownloader() {
    return (
        <form action={`${import.meta.env.VITE_TOOLS_API_URL ?? 'https://tools-api.amayakuro.com'}/download`} method="post">
            <label htmlFor="youtube-url">YouTube URL</label>{' '}
            <input id="youtube-url" name="url" type="url" required />{' '}
            <button type="submit">Download MP4</button>
        </form>
    );
}

function TotpGenerator() {
    const [result, setResult] = useState('');
    async function generate(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const secret = String(new FormData(event.currentTarget).get('key'));
        try {
            setResult(await totp(secret));
        } catch (error) {
            setResult(error instanceof Error ? error.message : 'Could not generate a code.');
        }
    }
    return (
        <form onSubmit={generate}>
            <label htmlFor="totp-key">Base32 secret</label>{' '}
            <input id="totp-key" name="key" type="password" autoComplete="off" required />{' '}
            <button type="submit">Generate OTP</button>{' '}
            <output aria-live="polite">{result}</output>
        </form>
    );
}

const tools = [
    { id: 'youtube', title: 'YouTube downloader', Tool: YoutubeDownloader },
    { id: 'totp', title: 'TOTP generator', Tool: TotpGenerator },
];

export default function Tools() {
    return (
        <main>
            <h1>Tools</h1>
            {tools.map(({ id, title, Tool }) => (
                <section key={id} aria-labelledby={id}>
                    <h2 id={id}>{title}</h2>
                    <Tool />
                </section>
            ))}
        </main>
    );
}
