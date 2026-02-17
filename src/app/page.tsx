import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
	return (
		<main className="min-h-screen flex-col items-center justify-center">
			<div className="text-center space-y-6">
				<h1 className="text-5xl font-bold">Artem Rebenkov</h1>
				<p className="text-muted-foreground max-w-xl mx-auto">
					Fullstack Developer specializing in Next.js, scalable architectures
					and modern UI systems.
				</p>
				<Button size="lg">View Projects</Button>
			</div>
		</main>
	);
}
