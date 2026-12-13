"use client";

import { useActionState } from "react";
import { deleteAccount } from "../lib/auth-actions";

export function DeleteAccountForm() {
    const [state, formAction, isPending] = useActionState(deleteAccount, null);

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-1.5">
                <label
                    htmlFor="confirm-delete"
                    className="block text-xs font-semibold uppercase tracking-wider text-light-200 ml-1"
                >
                    Type &quot;DELETE&quot; to confirm
                </label>
                <div className="flex items-center gap-3">
                    <input
                        id="confirm-delete"
                        type="text"
                        name="confirmDelete"
                        placeholder="DELETE"
                        className="w-full bg-dark-100/60 border border-red-500/25 focus:border-red-400 focus:ring-1 focus:ring-red-400 rounded-xl px-4 py-3 text-sm text-white placeholder-light-200/40 outline-hidden transition-all shadow-inner shadow-light-100/5"
                    />
                    {isPending && (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                            className="size-6 text-red-400 animate-spin shrink-0"
                        >
                            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                    )}
                </div>
            </div>

            <div className="pt-1 flex justify-end">
                <button
                    type="submit"
                    disabled={isPending}
                    className="py-2.5 px-6 rounded-xl font-bold text-sm text-red-300 bg-red-500/15 border border-red-500/40 hover:bg-red-500/25 hover:text-white active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {isPending ? "Deleting..." : "Delete Account"}
                </button>
            </div>

            {state?.error && <span className="text-xs text-red-400 block">{state.error}</span>}
        </form>
    );
}
