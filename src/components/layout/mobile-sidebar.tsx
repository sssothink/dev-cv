import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { SidebarContent } from "./sidebar-content";

export function MobileSidebar() {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant="ghost" size="icon" className="md:hidden">
					<Menu className="h-5 w-5" />
				</Button>
			</SheetTrigger>

			<SheetContent side="left" className="p-8" title="Navigation Menu">
				<SidebarContent />
			</SheetContent>
		</Sheet>
	);
}
