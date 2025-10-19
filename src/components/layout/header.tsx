"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Droplets, LogOut, Menu, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth, useUser } from "@/firebase";
import { useRouter } from "next/navigation";


const navLinks = [
    { href: "/products", label: "Products" },
    { href: "/quiz", label: "Water Finder" },
    { href: "/sustainability", label: "Sustainability" },
];

export function Header() {
    const pathname = usePathname();
    const { user, isUserLoading } = useUser();
    const auth = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await auth.signOut();
        router.push('/');
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center">
                <Link href="/" className="mr-6 flex items-center gap-2">
                    <Droplets className="h-6 w-6 text-primary" />
                    <span className="hidden font-bold sm:inline-block font-headline text-lg">
                        AquaSource
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex flex-1 items-center justify-end gap-2">
                    {isUserLoading ? (
                        <div className="h-8 w-24 bg-muted rounded-md animate-pulse" />
                    ) : user ? (
                        <>
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="/dashboard" aria-label="My Dashboard">
                                    <User className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Logout">
                                <LogOut className="h-5 w-5" />
                            </Button>
                        </>
                    ) : (
                        <div className="hidden md:flex items-center gap-2">
                            <Button variant="ghost" asChild>
                                <Link href="/login">Log In</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/signup">Sign Up</Link>
                            </Button>
                        </div>
                    )}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <Link href="/" className="mr-6 flex items-center gap-2 mb-8">
                                <Droplets className="h-6 w-6 text-primary" />
                                <span className="font-bold font-headline text-lg">
                                    AquaSource
                                </span>
                            </Link>
                            <div className="flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            "text-lg",
                                            pathname === link.href ? "text-primary font-semibold" : "text-muted-foreground"
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="border-t mt-4 pt-4">
                                {isUserLoading ? (
                                    <div className="h-8 w-full bg-muted rounded-md animate-pulse" />
                                ) : user ? (
                                    <Button variant="outline" onClick={handleLogout} className="w-full">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Logout
                                    </Button>
                                ) : (
                                    <div className="flex flex-col gap-2">
                                        <Button variant="outline" asChild className="w-full">
                                            <Link href="/login">Log In</Link>
                                        </Button>
                                        <Button asChild className="w-full">
                                            <Link href="/signup">Sign Up</Link>
                                        </Button>
                                    </div>
                                )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
