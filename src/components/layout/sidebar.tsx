import { SidebarContent } from "./sidebar-content";

export function Sidebar() {
	return (
		<aside
			className="hidden md:flex md:flex-col
        md:fixed md:left-0 md:top-16
        md:h-[calc(100vh-4rem)]
        md:w-80
        border-r bg-background
        px-8 py-10
        overflow-y-auto"
		>
			<SidebarContent />
		</aside>
	);
}
