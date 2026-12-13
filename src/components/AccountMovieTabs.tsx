"use client";

import { useState } from "react";
import Link from "next/link";
import MovieCollectionGrid, { SavedMovieItem } from "./MovieCollectionGrid";

interface AccountMovieTabsProps {
    likedMovies: SavedMovieItem[];
    watchlist: SavedMovieItem[];
}

export default function AccountMovieTabs({
    likedMovies,
    watchlist,
}: AccountMovieTabsProps) {
    const [activeTab, setActiveTab] = useState<"liked" | "watchlist">("liked");

    const isLikedTab = activeTab === "liked";
    const activeMovies = isLikedTab ? likedMovies : watchlist;

    return (
        <section className="bg-dark-100/80 border border-light-100/15 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl shadow-light-100/5 space-y-6">
            {/* Tab Switcher */}
            <div className="flex flex-wrap items-center gap-3 border-b border-light-100/10 pb-4">
                <button
                    type="button"
                    onClick={() => setActiveTab("liked")}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        isLikedTab
                            ? "bg-pink-500/15 border-pink-500/45 text-white shadow-md shadow-pink-500/10"
                            : "bg-dark-100/50 border-light-100/10 text-light-200 hover:text-white hover:border-light-100/25"
                    }`}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={isLikedTab ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={isLikedTab ? "0" : "2"}
                        className={`size-4 ${isLikedTab ? "text-pink-500" : "text-pink-400"}`}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"
                        />
                    </svg>
                    <span>Liked Movies</span>
                    <span className="px-2 py-0.5 rounded-full text-xs bg-dark-100/80 border border-light-100/15 text-light-200">
                        {likedMovies.length}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab("watchlist")}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        !isLikedTab
                            ? "bg-linear-to-r from-[#D6C7FF]/20 to-[#AB8BFF]/25 border-[#AB8BFF]/50 text-white shadow-md shadow-[#AB8BFF]/10"
                            : "bg-dark-100/50 border-light-100/10 text-light-200 hover:text-white hover:border-light-100/25"
                    }`}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={!isLikedTab ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        className="size-4 text-[#AB8BFF]"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                        />
                    </svg>
                    <span>My Watchlist</span>
                    <span className="px-2 py-0.5 rounded-full text-xs bg-dark-100/80 border border-light-100/15 text-light-200">
                        {watchlist.length}
                    </span>
                </button>
            </div>

            {/* Active Tab Content */}
            {activeMovies.length > 0 ? (
                <MovieCollectionGrid
                    movies={activeMovies}
                    accent={isLikedTab ? "pink" : "purple"}
                />
            ) : (
                <div className="border border-dashed border-light-100/15 rounded-2xl p-10 text-center space-y-3 bg-dark-100/40">
                    <div
                        className={`size-12 mx-auto rounded-full flex items-center justify-center ${
                            isLikedTab
                                ? "bg-pink-500/10 text-pink-400"
                                : "bg-light-100/10 text-[#AB8BFF]"
                        }`}
                    >
                        {isLikedTab ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                className="size-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"
                                />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                className="size-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                                />
                            </svg>
                        )}
                    </div>
                    <h3 className="text-base font-semibold text-white">
                        {isLikedTab ? "No liked movies yet" : "Your watchlist is empty"}
                    </h3>
                    <p className="text-sm text-light-200 max-w-md mx-auto">
                        {isLikedTab
                            ? "Tap the heart on any movie details page to keep track of your favorites."
                            : "Save movies you want to watch later and they will show up right here."}
                    </p>
                    <div className="pt-2">
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center py-2.5 px-5 rounded-xl font-bold text-sm text-primary bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] hover:shadow-lg hover:shadow-[#AB8BFF]/25 hover:brightness-105 transition-all"
                        >
                            {isLikedTab ? "Discover Movies" : "Browse Movies"}
                        </Link>
                    </div>
                </div>
            )}
        </section>
    );
}
