import Image from "next/image";

export default function HomePage() {
	return (
		<main className="flex min-h-screen">
			<aside className="flex flex-col items-center gap-6 border-r px-12 pt-8 w-80">
				<div className="relative w-40 h-40">
					<div className="absolute overflow-hidden w-40 h-50"></div>
					<Image
						className="rounded-full object-cover relative w-50 h-40"
						src="/images/avatar.webp"
						width={400}
						height={400}
						alt="Artem Rebenkov"
					></Image>
				</div>

				<div className="flex flex-col items-center text-center">
					<h2 className="text-xl font-bold">Artem Rebenkov</h2>
					<p className="text-sm text-muted-foreground">Fullstack Developer</p>
				</div>

				<div className="">
					<h3 className="text-base font-semibold text-muted-foreground">
						Skills
					</h3>
					<div className="flex flex-wrap gap-1.5 mt-2">
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							React
						</span>
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							TypeScript
						</span>
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							Next.js
						</span>
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							TanStack Query
						</span>
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							Redux toolkit
						</span>
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							Node.js / Express
						</span>
						<span className="px-2 py-1 rounded bg-primary/10 text-primary text-sm">
							Tailwind
						</span>
					</div>
				</div>

				<div className="flex flex-col w-full gap-2 text-sm">
					<h3 className="text-base font-semibold text-muted-foreground">
						Contacts
					</h3>
					<p>
						<a href="mailto:rebenkov2002@mail.ru" className="text-primary">
							rebenkov2002@mail.ru
						</a>
					</p>
					<p>
						<a href="tel:+375447395854" className="text-primary">
							+375 44 739 58 54
						</a>
					</p>
					<p>
						<a
							href="https://github.com/sssothink"
							className="text-primary"
							target="_blank"
						>
							GitHub
						</a>
					</p>
					<p>
						<a
							href="https://www.linkedin.com/in/artem-rebenkov-a985b0338/"
							className="text-primary"
							target="_blank"
						>
							LinkedIn
						</a>
					</p>
				</div>
			</aside>
			<section className="flex min-h-[calc(100vh-4rem)] items-center px-6">
				<div className="mx-auto max-w-4xl w-full space-y-8">
					<div className="space-y-4">
						<h1 className="text-5xl md:text-6xl font-bold tracking-tight">
							Building scalable web applications with modern architecture
						</h1>

						<p className="text-lg text-muted-foreground max-w-2xl">
							I create fast, production-ready applications using modern
							technologies and clean UI systems.
						</p>
					</div>

					<div className="flex gap-4">
						<button className="rounded-lg bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition">
							View Projects
						</button>

						<button className="rounded-lg border px-6 py-3 text-sm font-medium hover:bg-accent transition">
							Download CV
						</button>
					</div>
				</div>
			</section>
		</main>
	);
}
