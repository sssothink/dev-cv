"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./mode-toggle";

export function Navbar() {
	return (
		<header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
				<Link href="/" className="font-semibold tracking-tight">
					NextCV
				</Link>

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
