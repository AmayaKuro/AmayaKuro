export async function totp(secret: string, time = Date.now(), digits = 6): Promise<string> {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    const key = secret.toUpperCase().replace(/\s/g, '').replace(/=+$/, '');
    if (!/^[A-Z2-7]+$/.test(key) || ![0, 2, 4, 5, 7].includes(key.length % 8)) {
        throw new Error('Enter a valid Base32 secret.');
    }
    const bytes = new Uint8Array(Math.floor(key.length * 5 / 8));
    let buffer = 0;
    let bits = 0;
    let index = 0;
    for (const char of key) {
        buffer = (buffer << 5) | alphabet.indexOf(char);
        bits += 5;
        if (bits >= 8) {
            bits -= 8;
            bytes[index++] = buffer >>> bits;
            buffer &= (1 << bits) - 1;
        }
    }
    if (buffer !== 0) throw new Error('Enter a valid Base32 secret.');
    const counter = new DataView(new ArrayBuffer(8));
    counter.setBigUint64(0, BigInt(Math.floor(time / 30_000)));
    const signingKey = await crypto.subtle.importKey('raw', bytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
    const signature = new DataView(await crypto.subtle.sign('HMAC', signingKey, counter));
    const offset = signature.getUint8(signature.byteLength - 1) & 15;
    return String((signature.getUint32(offset) & 0x7fffffff) % 10 ** digits).padStart(digits, '0');
}
