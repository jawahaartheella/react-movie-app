"use client";

import { useActionState, useState } from "react";
import { changePassword } from "../lib/auth-actions";
import { PASSWORD_FIELDS, PasswordFieldKey } from "../types";

export function PasswordUpdateForm() {
    const [state, formAction, isPending] = useActionState(changePassword, null);
    const [visibleFields, setVisibleFields] = useState<Record<PasswordFieldKey, boolean>>({
        current: false,
        new: false,
        confirm: false,
    });

    const toggleVisibility = (key: PasswordFieldKey) => {
        setVisibleFields((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <form action={formAction} className="space-y-4">
            {PASSWORD_FIELDS.map((field) => {
                const isVisible = visibleFields[field.key];

                return (
                    <div key={field.key} className="space-y-1.5">
                        <label
                            htmlFor={field.id}
                            className="block text-xs font-semibold uppercase tracking-wider text-light-200 ml-1"
                        >
                            {field.label}
                        </label>
                        <div className="relative">
                            <input
                                id={field.id}
                                type={isVisible ? "text" : "password"}
                                name={field.name}
                                placeholder={field.placeholder}
                                className="w-full bg-dark-100/60 px-4 pr-11 py-3 
                                    border border-light-100/15 rounded-xl
                                    focus:border-[#AB8BFF] focus:ring-1 focus:ring-[#AB8BFF] 
                                    text-sm text-white placeholder-light-200/40 
                                    outline-hidden transition-all shadow-inner shadow-light-100/5"
                            />
                            <button
                                type="button"
                                onClick={() => toggleVisibility(field.key)}
                                aria-label={`Toggle ${field.label.toLowerCase()} visibility`}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-200/70 hover:text-white transition-colors cursor-pointer"
                            >
                                {isVisible ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="size-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="size-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                );
            })}

            <div className="pt-1 flex justify-end">
                <button
                    type="submit"
                    disabled={isPending}
                    className="py-2.5 px-6 rounded-xl
                        font-bold text-sm text-primary 
                        bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] 
                        hover:shadow-lg hover:shadow-[#AB8BFF]/25 hover:brightness-105 
                        active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {isPending ? "Updating..." : "Update Password"}
                </button>
            </div>

            {state?.error && <span className="text-xs text-red-400 block">{state.error}</span>}
            {state?.message && <span className="text-xs text-green-400 block whitespace-pre-line">{state.message}</span>}
        </form>
    );
}
