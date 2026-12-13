"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "../lib/auth-actions";
import { addLike, findIfLiked, removeLike } from "../lib/actions";
import { Movie } from "../types";

interface LikeButtonProps {
    movie?: Movie;
}

export default function LikeButton({ movie }: LikeButtonProps) {
    const [user, setUser] = useState(null);
    const [isLiked, setLikeState] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        getCurrentUser()
            .then(async (currentUser) => {
                setUser(currentUser);
                if (currentUser && movie?.id) {
                    const response = await findIfLiked(Number(movie.id), currentUser.id);
                    setLikeState(response);
                }
            });
    }, [movie?.id]);

    const handleLike = async () => {
        if (!user) {
            if (window.confirm("Please sign in to like movies. Would you like to go to the login page?")) {
                router.push("/login");
            }
            return;
        }

        if (!movie || isLoading) return; // Prevent spamming while request is in flight
        setIsLoading(true);

        const nextLikedState = !isLiked;
        setLikeState(nextLikedState); // Optimistic UI: update state immediately, 
        // then revert if the API call fails

        try {
            if (isLiked) {
                await removeLike(Number(movie.id), user.id);
            } else {
                await addLike(movie, user.id);
            }
        } catch (error) {
            console.log("Error occured while adding a like: ", error);
            setLikeState(!nextLikedState); // Revert back if database fails
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <button
            type="button"
            onClick={handleLike}
            className="group w-full bg-dark-100/80 py-3 px-4
                flex items-center justify-center gap-2.5 
                border border-light-100/20 rounded-xl hover:border-pink-500/50
                font-semibold text-sm transition-all   
                text-white hover:text-pink-400 shadow-md cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                className={`size-5 transition-transform 
                    ${isLiked
                        ? "scale-110 text-pink-500 fill-pink-500"
                        : "text-light-200 fill-light-200 group-hover:fill-pink-400"}`
                }
                strokeWidth="2">
                <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
            </svg>
            <span>{isLiked ? "Liked" : "Like Movie"}</span>
        </button>
    );
}
