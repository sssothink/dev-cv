export default function HomePage() {
	return (
		<main className="flex">
			<section className="flex min-h-[calc(100vh-4rem)] items-center px-6">
				<div className="mx-auto max-w-4xl w-full space-y-8">
					<div className="space-y-4">
						<h1 className="text-5xl md:text-6xl font-bold tracking-tight">
							Building scalable web applications with modern architecture
						</h1>

						<p className="text-lg text-muted-foreground max-w-2xl">
							Fullstack developer with 2+ years of experience building SaaS and
							production-ready web applications using React, Next.js and
							Node.js.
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
