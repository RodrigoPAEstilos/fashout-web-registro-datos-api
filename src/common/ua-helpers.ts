export function detectBrowser(ua: string | undefined): string | null {
    if (!ua) return null;
    if (/edg\/|edg/i.test(ua)) return 'Edge';
    if (/opr\/|opera/i.test(ua)) return 'Opera';
    if (/chrome\/|crios/i.test(ua) && !/edg|opr\//i.test(ua)) return 'Chrome';
    if (/firefox\/|fxios/i.test(ua)) return 'Firefox';
    if (/safari/i.test(ua) && !/chrome|crios|edg|opr\//i.test(ua)) return 'Safari';
    return null;
}

export function detectOS(ua: string | undefined): string | null {
    if (!ua) return null;
    if (/windows nt/i.test(ua)) return 'Windows';
    if (/mac os x/i.test(ua) && !/iphone|ipad/i.test(ua)) return 'macOS';
    if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
    if (/android/i.test(ua)) return 'Android';
    if (/linux/i.test(ua)) return 'Linux';
    return null;
}

export function detectDevice(ua: string | undefined): 'mobile' | 'tablet' | 'desktop' {
    if (!ua) return 'desktop';
    if (/ipad|tablet/i.test(ua)) return 'tablet';
    if (/android/i.test(ua) && !/mobile/i.test(ua)) return 'tablet';
    if (/mobi|iphone|ipod|android.+mobile/i.test(ua)) return 'mobile';
    return 'desktop';
}

export function extractClientIp(headers: Record<string, any>, remote?: string | null): string | null {
    const xff = headers['x-forwarded-for'] as string | undefined; // puede tener múltiples IPs
    const first = xff?.split(',').map(s => s.trim()).find(Boolean);
    const ip =
        first ||
        (headers['x-real-ip'] as string | undefined) ||
        (headers['cf-connecting-ip'] as string | undefined) ||
        remote ||
        null;
    return ip ? ip.replace(/^::ffff:/, '') : null;
}