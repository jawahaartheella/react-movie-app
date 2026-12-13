"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "../lib/auth-actions";
import { addToWatchlist, findIfSaved, removeFromWatchlist } from "../lib/actions";
import { Movie } from "../types";

interface WatchlistButtonProps {
    movie?: Movie;
}

export default function WatchlistButton({ movie }: WatchlistButtonProps) {
    const [user, setUser] = useState(null);
    const [isSaved, setSavedState] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        getCurrentUser()
            .then(async (currentUser) => {
                setUser(currentUser);
                if (currentUser && movie?.id) {
                    const response = await findIfSaved(Number(movie?.id), currentUser.id);
                    setSavedState(response);
                }
            });
    }, [movie?.id]);

    const handleWatchlist = async () => {
        if (!user) {
            if (window.confirm("Please sign in to save movies to your watchlist. Would you like to go to the login page?")) {
                router.push("/login");
            }
            return;
        }

        if (isLoading) return; // Prevent spamming while request is in flight
        setIsLoading(true);

        const nextSavedState = !isSaved;
        setSavedState(nextSavedState); // Optimistic UI: update state immediately, 
        // then revert if the API call fails

        try {
            if (isSaved) {
                await removeFromWatchlist(Number(movie?.id), user.id);
            } else {
                await addToWatchlist(movie, user.id);
            }
        } catch (error) {
            console.log("Error occured while updating watchlist: ", error);
            setSavedState(!nextSavedState); // Revert back if database fails
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <button
            type="button"
            onClick={handleWatchlist}
            className={`w-full py-3 px-4
                flex items-center justify-center gap-2.5 
                rounded-xl font-semibold text-sm transition-all cursor-pointer shadow-lg ${isSaved
                    ? "bg-linear-to-r from-[#D6C7FF]/35 to-[#AB8BFF]/35 border border-[#AB8BFF]/60 text-white shadow-[#AB8BFF]/15"
                    : "bg-linear-to-r from-[#D6C7FF]/20 to-[#AB8BFF]/20 border border-light-100/30 text-white hover:from-[#D6C7FF]/30 hover:to-[#AB8BFF]/30"
                }`}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`size-5 transition-transform ${isSaved
                        ? "scale-110 text-[#AB8BFF] fill-[#AB8BFF]"
                        : "text-light-100 fill-none"
                    }`}
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                />
            </svg>
            <span>{isSaved ? "In Watchlist" : "Add to Watchlist"}</span>
        </button>
    );
}
