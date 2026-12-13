"use client";

import { useActionState } from "react";
import { changePassword } from "../lib/auth-actions";

export function PasswordUpdateForm() {

    const [state, formAction, isPending] = useActionState(changePassword, null);

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-1.5">
                <label htmlFor="current-password"
                    className="block text-xs font-semibold uppercase 
                        tracking-wider text-light-200 ml-1">
                    Current Password
                </label>
                <div className="relative">
                    <input id="current-password" type="password"
                        name="currentPassword" placeholder="Enter current password"
                        className="w-full bg-dark-100/60 px-4 pr-11 py-3 
                            border border-light-100/15 rounded-xl
                            focus:border-[#AB8BFF] focus:ring-1 focus:ring-[#AB8BFF] 
                            text-sm text-white placeholder-light-200/40 
                            outline-hidden transition-all shadow-inner shadow-light-100/5"
                    />
                    <button type="button" aria-label="Toggle current password visibility"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 
                            text-light-200/70 hover:text-white transition-colors cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth={1.75} stroke="currentColor" className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="space-y-1.5">
                <label htmlFor="new-password"
                    className="block text-xs font-semibold uppercase 
                        tracking-wider text-light-200 ml-1">
                    New Password
                </label>
                <div className="relative">
                    <input id="new-password" type="password"
                        name="newPassword" placeholder="Enter new password"
                        className="w-full bg-dark-100/60 px-4 pr-11 py-3 
                            border border-light-100/15 rounded-xl 
                            focus:border-[#AB8BFF] focus:ring-1 focus:ring-[#AB8BFF] 
                            text-sm text-white placeholder-light-200/40 
                            outline-hidden transition-all shadow-inner shadow-light-100/5"
                    />
                    <button type="button" aria-label="Toggle new password visibility"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 
                        text-light-200/70 hover:text-white transition-colors cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth={1.75} stroke="currentColor" className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="space-y-1.5">
                <label htmlFor="confirm-password"
                    className="block text-xs font-semibold uppercase 
                    tracking-wider text-light-200 ml-1">
                    Confirm New Password
                </label>
                <div className="relative">
                    <input id="confirm-password" type="password"
                        name="confirmPassword" placeholder="Confirm new password"
                        className="w-full bg-dark-100/60 px-4 pr-11 py-3 
                        border border-light-100/15 rounded-xl 
                        focus:border-[#AB8BFF] focus:ring-1 focus:ring-[#AB8BFF] 
                        text-sm text-white placeholder-light-200/40 
                        outline-hidden transition-all shadow-inner shadow-light-100/5"
                    />
                    <button type="button" aria-label="Toggle confirm password visibility"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 
                        text-light-200/70 hover:text-white transition-colors cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="pt-1 flex justify-end">
                <button type="submit"
                    className="py-2.5 px-6 rounded-xl
                        font-bold text-sm text-primary 
                        bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] 
                        hover:shadow-lg hover:shadow-[#AB8BFF]/25 hover:brightness-105 
                        active:scale-[0.99] transition-all cursor-pointer">
                    Update Password
                </button>
            </div>

            {state?.error && <span className="text-xs text-red-400 block">{state.error}</span>}
            {state?.message && <span className="text-xs text-green-400 block whitespace-pre-line">{state.message}</span>}
        </form>
    )
}