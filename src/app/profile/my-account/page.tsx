import Link from "next/link";
import { redirect } from "next/navigation";

import Navbar from "../../../components/Navbar";
import AccountMovieTabs from "../../../components/AccountMovieTabs";
import { SavedMovieItem } from "../../../components/MovieCollectionGrid";
import { createClient } from "../../../lib/supabase/server";
import { getLikedMovies, getWatchlist } from "../../../lib/actions";

export default async function MyAccountPage() {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    const join_year = new Date(user.created_at).getFullYear();

    const likedMovies = await getLikedMovies(user.id);
    const watchlist = await getWatchlist(user.id);

    console.log(likedMovies.length);
    console.log(watchlist.length);

    return (
        <main className="min-h-screen relative bg-primary pb-20 overflow-hidden">
            <div className="pattern opacity-35 pointer-events-none" />

            <div className="wrapper">
                <Navbar />

                <div className="w-full max-w-5xl mx-auto mt-6 space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-bold text-white text-left max-w-none mx-0">
                                My <span className="text-gradient">Account</span>
                            </h1>
                            <p className="text-sm text-light-200 mt-1.5">
                                View your profile details, saved watchlist, and liked movies
                            </p>
                        </div>

                        <div className="flex items-center gap-3 self-start">
                            <Link
                                href="/profile/settings"
                                className="inline-flex items-center gap-2 text-light-100 hover:text-white transition-colors text-sm font-semibold bg-dark-100/70 border border-light-100/15 hover:border-[#AB8BFF]/50 px-4 py-2 rounded-xl backdrop-blur-md"
                            >
                                Settings
                            </Link>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-light-200 hover:text-white transition-colors text-sm font-semibold bg-dark-100/70 border border-light-100/15 px-4 py-2 rounded-xl backdrop-blur-md"
                            >
                                <span>&larr;</span> Back to Movies
                            </Link>
                        </div>
                    </div>

                    {/* Profile Overview */}
                    <section className="bg-dark-100/80 border border-light-100/15 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl shadow-light-100/5">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                            <div className="flex items-center gap-5">
                                <div className="size-18 sm:size-20 rounded-full bg-linear-to-br from-[#D6C7FF]/25 to-[#AB8BFF]/25 border border-[#AB8BFF]/40 flex items-center justify-center text-light-100 shrink-0 shadow-lg shadow-[#AB8BFF]/10">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.75"
                                        className="size-9"
                                    >
                                        <circle cx="12" cy="8" r="4.5" />
                                        <path strokeLinecap="round" d="M4.5 20a7.5 7.5 0 0 1 15 0" />
                                    </svg>
                                </div>

                                <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <h2 className="text-xl sm:text-2xl font-bold text-white">
                                            {user?.user_metadata?.display_name || "New User"}
                                        </h2>
                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#AB8BFF]/15 border border-[#AB8BFF]/30 text-light-100">
                                            Member
                                        </span>
                                    </div>
                                    <p className="text-sm text-light-200">
                                        {user?.email}
                                    </p>
                                    <p className="text-xs text-gray-100">
                                        Member since {join_year}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:min-w-[300px]">
                                <div className="stat-card">
                                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-light-200">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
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
                                        <span>Watchlist</span>
                                    </div>
                                    <p className="text-2xl font-bold text-white mt-2">{watchlist.length}</p>
                                </div>

                                <div className="stat-card">
                                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-light-200">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            className="size-4 text-pink-500"
                                        >
                                            <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                                        </svg>
                                        <span>Liked</span>
                                    </div>
                                    <p className="text-2xl font-bold text-white mt-2">{likedMovies.length}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Liked Movies & Watchlist Tabs */}
                    <AccountMovieTabs
                        likedMovies={likedMovies as SavedMovieItem[]}
                        watchlist={watchlist as SavedMovieItem[]}
                    />
                </div>
            </div>
        </main>
    );
}
