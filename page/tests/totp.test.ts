import { expect, test } from 'bun:test';
import { totp } from '../src/pages/tools/totp';

test('matches RFC 6238 Appendix B SHA-1 at Unix time 59', async () => {
    expect(await totp('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', 59_000, 8)).toBe('94287082');
});
