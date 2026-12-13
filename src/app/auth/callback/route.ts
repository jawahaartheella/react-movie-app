import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url);

    const code = searchParams.get("code");
    const message = searchParams.get("message");
    const errorDescription = searchParams.get("error_description");

    // where to send the user after handling callback
    const next = searchParams.get("next") ?? "/";
    const safeNext = next.startsWith("/") ? next : "/";

    // If supabase sent an error
    if (errorDescription) {
        return NextResponse.redirect(
            `${origin}${safeNext}?error=${encodeURIComponent(errorDescription)}`
        );
    }

    // If supabase sent a PKCE ?code= (final verification complete)
    if (code) {
        const supabase = await createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
            return NextResponse.redirect(
                `${origin}${safeNext}?error=${encodeURIComponent(error.message)}`
            );
        }

        return NextResponse.redirect(
            `${origin}${safeNext}?message=${encodeURIComponent("Your email has been updated successfully!")}`
        );
    }

    // If supbase snet an intermediate ?message=
    if (message) {
        return NextResponse.redirect(
            `${origin}${safeNext}?message=${encodeURIComponent(message)}`
        );
    }

    // Fallback
    return NextResponse.redirect(`${origin}${safeNext}`);
}