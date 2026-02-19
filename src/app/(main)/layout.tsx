import { Sidebar } from "@/components/layout/sidebar";

export default function MainLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen">
			<Sidebar />
			<main
				className="pt-16
          md:pl-80
          min-h-screen"
			>
				{children}
			</main>
		</div>
	);
}
