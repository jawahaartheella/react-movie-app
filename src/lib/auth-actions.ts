"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import { sql } from "./db";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email: string) {
    return EMAIL_REGEX.test(email);
}

function getAuthFormDetails(formFields: string[], formData: FormData) {
    return Object.fromEntries(
        formFields.map((f) => [f, formData.get(f) as string])
    );
}

export async function signup(formData: FormData) {
    const supabase = await createClient();
    const { name, email, password } = getAuthFormDetails(["name", "email", "password"], formData);
    const trimmedEmail = email?.trim();

    if (!name?.trim()) {
        redirect("/register?error=" + encodeURIComponent("Please enter your name."));
    }

    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
        redirect("/register?error=" + encodeURIComponent("Please enter a valid email address."));
    }

    if (!password) {
        redirect("/register?error=" + encodeURIComponent("Please enter a password."));
    }

    const { error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
            data: {
                display_name: name.trim()
            }
        }
    });

    if (error) {
        redirect("/register?error=" + encodeURIComponent(error.message));
    }

    revalidatePath("/", "layout");
    redirect('/');
}

export async function login(formData: FormData) {
    const supabase = await createClient();
    const { email, password } = getAuthFormDetails(["email", "password"], formData);
    const trimmedEmail = email?.trim();

    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
        redirect("/login?error=" + encodeURIComponent("Please enter a valid email address."));
    }

    if (!password) {
        redirect("/login?error=" + encodeURIComponent("Please enter your password."));
    }

    const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password
    });

    if (error) {
        redirect("/login?error=" + encodeURIComponent(error.message));
    }

    revalidatePath("/", "layout");
    redirect("/");
}

export async function logout() {
    const supabase = await createClient();
    await supabase.auth.signOut();

    revalidatePath("/", "layout");
    redirect("/login");
}

export async function getCurrentUser() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return user;
}

export async function changeEmail(
    prevState: { error?: string; message?: string } | null,
    formData: FormData
) {
    const supabase = await createClient();
    const newEmail = (formData.get("email") as string)?.trim();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login")
    }

    if (!newEmail) {
        return { error: "Email is required" };
    }

    if (!isValidEmail(newEmail)) {
        return { error: "Please enter a valid email address." };
    }

    if (newEmail.toLowerCase() === user?.email?.toLowerCase()) {
        return { error: "The new email address is the same as the current email address." };
    }

    const { error } = await supabase.auth.updateUser(
        { email: newEmail },
        { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback` }
    );

    if (error) {
        return { error: error.message };
    }

    return { message: "A verification email has been sent to your current and new email address.\n Please verify it to complete the change." };
}


export async function changePassword(
    prevState: { error?: string; message?: string } | null,
    formData: FormData
) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const currentPassword = formData.get('currentPassword') as string;
    const newPassword = formData.get('newPassword') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (!user) {
        redirect("/login");
    }

    if (!currentPassword) {
        return { error: "Please enter your current password to continue." }
    } else if (!newPassword) {
        return { error: "Please enter your new password to continue." }
    } else if (!confirmPassword) {
        return { error: "Please enter confirm password to continue." }
    }

    if (newPassword !== confirmPassword) {
        return { error: "New password and confirm password do not match." }
    }

    if (currentPassword === newPassword) {
        return { error: "New Password must be different from the Current Password.  " }
    }

    const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword
    });

    if (verifyError) {
        return { error: "Invalid current password, please enter your current password correctly." };
    }

    const { error } = await supabase.auth.updateUser({
        current_password: currentPassword,
        password: newPassword
    });

    if (error) {
        return { error: error.message };
    }
    return { message: "Password updated successfully!" };
}

export async function deleteAccount(
    prevState: { error?: string } | null,
    formData: FormData
) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const confirmDelete = (formData.get("confirmDelete") as string)?.trim();

    if (confirmDelete !== "DELETE") {
        return { error: 'Please type "DELETE" to confirm account deletion.' };
    }

    try {
        await sql`
            DELETE FROM auth.users
            WHERE id = ${user.id}
        `;
    } catch (error) {
        console.error("Error deleting user account: ", error);
        return { error: "Failed to delete account. Please try again." };
    }

    await supabase.auth.signOut({ scope: "local" });

    revalidatePath("/", "layout");
    redirect("/");
}


