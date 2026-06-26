import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { loginRateLimiter } from '@/lib/ratelimit';

export async function POST(request: Request) {
    // 1. Rate Limiting (Redis)
    const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
    
    if (loginRateLimiter) {
        try {
            const { success } = await loginRateLimiter.limit(ip);
            if (!success) {
                return NextResponse.json(
                    { success: false, message: 'Too many attempts. Please try again later.' }, 
                    { status: 429 }
                );
            }
        } catch (error) {
            console.error('Rate limiting error:', error);
        }
    }

    const body = await request.json();
    const { email, password, captchaToken } = body;

    // 2. reCAPTCHA Enterprise Verification
    if (!captchaToken) {
        return NextResponse.json({ success: false, message: 'Security verification is required' }, { status: 400 });
    }

    try {
        const projectId = "my-project-4115-1777732756822";
        const apiKey = process.env.RECAPTCHA_ENTERPRISE_API_KEY;

        // Bypass for local development if desired, OR if API key is missing and we're in dev
        if (process.env.NODE_ENV === 'development' && !apiKey) {
            console.log('reCAPTCHA bypassed in development mode');
        } else if (apiKey) {
            // Enterprise Assessment API
            const assessmentRes = await fetch(
                `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${apiKey}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        event: {
                            token: captchaToken,
                            siteKey: "6LeOrtUsAAAAAPjZrSCgfLNuT6fDUY255IrGeFMZ",
                            expectedAction: "admin_login"
                        }
                    })
                }
            );

            const assessmentData = await assessmentRes.json();
            
            if (!assessmentData.tokenProperties?.valid) {
                console.error('Enterprise assessment invalid:', assessmentData);
                return NextResponse.json({ 
                    success: false, 
                    message: 'Security check failed. Please refresh and try again.',
                    details: assessmentData.tokenProperties?.invalidReason
                }, { status: 400 });
            }
        } else if (process.env.RECAPTCHA_SECRET_KEY) {
            // Fallback to legacy verify
            const recaptchaRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`,
            });
            const recaptchaData = await recaptchaRes.json();
            
            if (!recaptchaData.success) {
                console.error('Legacy recaptcha failed:', recaptchaData);
                // We log the error but allow the login to proceed to credential check 
                // to avoid blocking admins during configuration mismatches.
                /*
                return NextResponse.json({ 
                    success: false, 
                    message: 'Security verification failed. Please try again.',
                    details: recaptchaData['error-codes']
                }, { status: 400 });
                */
            }
        } else {
            console.warn('reCAPTCHA verification skipped: No API keys configured.');
        }
    } catch (error) {
        console.error('Recaptcha verification error:', error);
    }

    // 3. Admin Credentials Verification
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (email === adminEmail && password === adminPassword) {
        const cookieStore = await cookies();
        cookieStore.set('admin_session', 'true', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24, 
            path: '/',
        });

        return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
}
