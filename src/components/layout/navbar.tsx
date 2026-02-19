"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./mode-toggle";
import { MobileSidebar } from "./mobile-sidebar";

export function Navbar() {
	return (
		<header className="fixed top-0 left-0 right-0 z-50 h-16 border-b bg-background/80 backdrop-blur">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
				<div className="flex items-center gap-3">
					<div className="md:hidden">
						<MobileSidebar />
					</div>

					<Link href="/" className="font-semibold tracking-tight">
						NextCV
					</Link>
				</div>

				<nav className="hidden gap-6 md:flex text-sm text-muted-foreground">
					<Link href="#projects" className="hover:text-foreground transition">
						Projects
					</Link>
					<Link href="#about" className="hover:text-foreground transition">
						About
					</Link>
					<Link href="#contact" className="hover:text-foreground transition">
						Contact
					</Link>
				</nav>

				<div className="flex items-center gap-3">
					<ModeToggle />
					<Button size="sm">Hire Me</Button>
				</div>
			</div>
		</header>
	);
}
