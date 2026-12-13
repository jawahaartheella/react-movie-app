import Link from "next/link";
import { redirect } from "next/navigation";

import Navbar from "../../../components/Navbar";
import { createClient } from "../../../lib/supabase/server";
import { EmailUpdateForm } from "../../../components/email-update-form";
import { PasswordUpdateForm } from "../../../components/password-update-form";
import { DeleteAccountForm } from "../../../components/delete-account-form";

export default async function SettingsPage() {

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <main className="min-h-screen relative bg-primary pb-20 overflow-hidden">
            <div className="pattern opacity-35 pointer-events-none" />

            <div className="wrapper">
                <Navbar />

                <div className="w-full max-w-2xl mx-auto mt-6 space-y-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-bold text-white text-left max-w-none mx-0">
                                Account <span className="text-gradient">Settings</span>
                            </h1>
                            <p className="text-sm text-light-200 mt-1.5">
                                Manage your email, password, and account preferences
                            </p>
                        </div>

                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 self-start text-light-200 hover:text-white transition-colors text-sm font-semibold bg-dark-100/70 border border-light-100/15 px-4 py-2 rounded-xl backdrop-blur-md"
                        >
                            <span>&larr;</span> Back to Movies
                        </Link>
                    </div>

                    {/* Change Email */}
                    <section className="bg-dark-100/80 border border-light-100/15 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl shadow-light-100/5">
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-white">Change Email</h2>
                            <p className="text-sm text-light-200 mt-1">
                                Update the email address associated with your account
                            </p>
                        </div>
                        <EmailUpdateForm user={user}></EmailUpdateForm>
                    </section>

                    {/* Change Password */}
                    <section className="bg-dark-100/80 border border-light-100/15 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl shadow-light-100/5">
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-white">Change Password</h2>
                            <p className="text-sm text-light-200 mt-1">
                                Choose a strong password to keep your account secure
                            </p>
                        </div>
                        <PasswordUpdateForm></PasswordUpdateForm>
                    </section>

                    {/* Delete Account */}
                    <section className="bg-dark-100/80 border border-red-500/25 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl shadow-red-500/5">
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-red-400">Delete Account</h2>
                            <p className="text-sm text-light-200 mt-1">
                                Permanently delete your account along with your saved watchlist and liked movies. This action cannot be undone.
                            </p>
                        </div>

                        <DeleteAccountForm />
                    </section>
                </div>
            </div>
        </main>
    );
}
