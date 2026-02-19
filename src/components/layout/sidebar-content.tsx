import { Github, Linkedin, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function SidebarContent() {
	return (
		<div className="flex flex-col h-full">
			<div className="flex flex-col items-center text-center space-y-4">
				<div className="relative w-32 h-32">
					<Image
						className="rounded-full object-cover border-4 border-primary/20 shadow-md"
						src="/images/avatar.webp"
						fill
						alt="Artem Rebenkov"
					></Image>
				</div>

				<div>
					<h2 className="text-xl font-semibold">Artem Rebenkov</h2>
					<p className="text-sm text-muted-foreground">Fullstack Developer</p>
					<p className="text-xs text-muted-foreground mt-1">
						Belarus · Open to Remote
					</p>
					<div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-medium">
						<span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
						Available for hire
					</div>
				</div>
			</div>

			<div className="mt-10">
				<h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
					What I Bring
				</h3>

				<ul className="mt-4 space-y-2 text-sm">
					<li>✔ Clean & scalable architecture</li>
					<li>✔ Strong TypeScript typing</li>
					<li>✔ Performance-first mindset</li>
					<li>✔ Product-oriented thinking</li>
				</ul>
			</div>

			<div className="mt-10">
				<h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
					Tech Stack
				</h3>
				<div className="mt-4 space-y-4 text-sm">
					<div>
						<p className="text-muted-foreground mb-2">Frontend</p>
						<div className="flex flex-wrap gap-2">
							{["React", "Next.js", "TypeScript", "Tailwind"].map((skill) => (
								<span
									key={skill}
									className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary
                  transition-all duration-200
                  hover:bg-primary hover:text-primary-foreground
                  hover:shadow-[0_0_12px_rgba(59,130,246,0.4)]"
								>
									{skill}
								</span>
							))}
						</div>
					</div>
					<div>
						<p className="text-muted-foreground mb-2">Backend</p>
						<div className="flex flex-wrap gap-2">
							{["Node.js", "Express", "Supabase", "MongoDB"].map((skill) => (
								<span
									key={skill}
									className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary
                  transition-all duration-200
                  hover:bg-primary hover:text-primary-foreground
                  hover:shadow-[0_0_12px_rgba(59,130,246,0.4)]"
								>
									{skill}
								</span>
							))}
						</div>
					</div>
				</div>
			</div>

			<div className="mt-10">
				<h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
					Contacts
				</h3>

				<div className="mt-4 space-y-3 text-sm">
					<Link
						href="mailto:rebenkov2002@mail.ru"
						className="flex items-center gap-2 hover:text-primary transition"
					>
						<Mail size={16} />
						Email
					</Link>

					<Link
						href="tel:+375447395854"
						className="flex items-center gap-2 hover:text-primary transition"
					>
						<Phone size={16} />
						Phone
					</Link>

					<Link
						href="https://github.com/sssothink"
						target="_blank"
						className="flex items-center gap-2 hover:text-primary transition"
					>
						<Github size={16} />
						GitHub
					</Link>

					<Link
						href="https://www.linkedin.com/in/artem-rebenkov-a985b0338/"
						target="_blank"
						className="flex items-center gap-2 hover:text-primary transition"
					>
						<Linkedin size={16} />
						LinkedIn
					</Link>
				</div>
			</div>
			<div className="mt-auto pt-10 text-xs text-muted-foreground">
				© {new Date().getFullYear()} Artem Rebenkov
			</div>
		</div>
	);
}
