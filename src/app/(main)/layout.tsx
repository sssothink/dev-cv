import { Sidebar } from "@/components/layout/sidebar";

export default function MainLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen">
			<Sidebar />
			{children}
		</div>
	);
}
