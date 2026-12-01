import Link from "next/link"
import ProfileDropdown from "./ProfileDropdown"

export default function Navbar() {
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