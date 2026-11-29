import Link from "next/link"
import ProfileDropdown from "./ProfileDropdown"
import { getCurrentUser } from "../lib/auth-actions";

export default function Navbar() {

    const getUser = async () => {
        return await getCurrentUser();
    }

    return (
        <>
            {/* Navigation Bar: Logo on the Left, Profile on the Right */}
            <nav className="flex items-center justify-between w-full mb-4 z-20 relative">
                <Link href="/" className="hover:opacity-80 transition-opacity">
                    <img src="/logo-no-bg.svg" alt="Logo" className="w-12 h-auto" />
                </Link>

                <ProfileDropdown />
            </nav>
        </>
    )
}