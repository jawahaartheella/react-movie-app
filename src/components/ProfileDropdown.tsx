'use client';

import { useState, useRef, useEffect, useTransition } from "react";
import Link from "next/link";

import { getCurrentUser, logout } from "../lib/auth-actions";

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isPending, startTransition] = useTransition();

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get current user
  useEffect(() => {
    getCurrentUser()
      .then((currentUser => {
        setUser(currentUser);
      }))
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Add logout function
  const handleLogout = () => {
    setIsOpen(false);
    startTransition(async () => {
      await logout();
    })
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Icon Button */}
      <button type="button" aria-label="User Profile Menu"
        onClick={() => setIsOpen(!isOpen)}
        className="size-10 bg-dark-100/80 hover:bg-dark-100
          rounded-full border border-light-100/20 hover:border-light-100/40 
          flex items-center justify-center 
          text-light-100 hover:text-white 
          transition-all cursor-pointer shadow-md">
        <svg xmlns="http://www.w3.org/2000/svg"
          fill="none" viewBox="0 0 24 24"
          strokeWidth="1.5" stroke="currentColor"
          className="size-5">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-48 bg-dark-100/95 border border-light-100/15 backdrop-blur-xl rounded-2xl shadow-2xl p-1.5 z-50">
          {
            user
              ? (
                <>
                  <Link href="/profile/my-account" onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2.5 
                        px-3.5 py-2.5 hover:bg-light-100/10 rounded-xl 
                        text-sm text-gray-100 hover:text-white 
                        transition-colors font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2"
                      className="size-4 text-light-100">
                      <circle cx="12" cy="8" r="5" />
                      <path d="M20 21a8 8 0 0 0-16 0" />
                    </svg>
                    <span>My Account</span>
                  </Link>
                  <Link href="/profile/settings" onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2.5 
                      px-3.5 py-2.5 hover:bg-light-100/10 rounded-xl
                      text-sm text-gray-100 hover:text-white 
                      transition-colors font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" fill="none"
                      strokeWidth="2" stroke="currentColor"
                      className="size-4 text-light-100">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                    </svg>
                    <span>Settings</span>
                  </Link>
                  <button onClick={handleLogout}
                    disabled={isPending}
                    className="flex items-center gap-2.5 w-full 
                      px-3.5 py-2.5 hover:bg-light-100/10 rounded-xl
                      text-sm text-gray-100 hover:text-white 
                      transition-colors font-medium cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2"
                      className="size-4 text-light-100">
                      <path d="m16 17 5-5-5-5" /><path d="M21 12H9" />
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    </svg>
                    <span>{isPending ? "Logging out..." : "Logout"}</span>
                  </button>
                </>
              )
              : (
                <Link href="/login" onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-gray-100 hover:text-white hover:bg-light-100/10 rounded-xl transition-colors font-medium"
                >
                  <svg xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 24 24"
                    strokeWidth="1.5" stroke="currentColor"
                    className="size-4 text-light-100">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                    />
                  </svg>
                  <span>Login / Sign Up</span>
                </Link>
              )
          }

        </div>
      )}
    </div>
  );
}
