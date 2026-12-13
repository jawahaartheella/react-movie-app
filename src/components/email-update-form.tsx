"use client";

import { useActionState } from "react";
import { changeEmail } from "../lib/auth-actions";

export function EmailUpdateForm({ user }) {

    const [state, formAction, isPending] = useActionState(changeEmail, null);

    return (
        <form action={formAction} noValidate className="space-y-4">
            <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase 
                        tracking-wider text-light-200 ml-1">
                    Current Email Address
                </label>
                <div className="w-full px-4 py-3 mb-4
                        bg-dark-100/60 border border-light-100/15 rounded-xl
                        text-sm tracking-wider text-light-200">
                    {user?.email}
                </div>
                <label htmlFor="new-email"
                    className="block text-xs font-semibold uppercase 
                        tracking-wider text-light-200 ml-1">
                    New Email Address
                </label>
                <div className="flex items-center gap-3">
                    <input
                        id="new-email"
                        type="email"
                        name="email"
                        placeholder="Enter your new email"
                        className="w-full px-4 py-3 bg-dark-100/60 
                            border border-light-100/15 rounded-xl 
                            focus:border-[#AB8BFF] focus:ring-1 focus:ring-[#AB8BFF] 
                            text-sm text-white placeholder-light-200/40 
                            outline-hidden transition-all shadow-inner shadow-light-100/5"
                    />
                    {isPending &&
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
                            className="size-6 text-light-100 animate-spin">
                            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                    }
                </div>
            </div>

            <div className="pt-1 flex justify-end">
                <button type="submit" disabled={isPending}
                    className="py-2.5 px-6 rounded-xl 
                        font-bold text-sm text-primary 
                        bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] 
                        hover:shadow-lg hover:shadow-[#AB8BFF]/25 hover:brightness-105 
                        active:scale-[0.99] transition-all cursor-pointer
                        disabled:opacity-60 disabled:cursor-not-allowed">
                    Update Email
                </button>
            </div>

            {state?.error && <span className="text-xs text-red-400 block">{state.error}</span>}
            {state?.message && <span className="text-xs text-green-400 block whitespace-pre-line">{state.message}</span>}
        </form>
    )
}