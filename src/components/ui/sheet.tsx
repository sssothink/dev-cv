"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/utils";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const Sheet = Dialog.Root;
const SheetTrigger = Dialog.Trigger;
const SheetClose = Dialog.Close;
const SheetPortal = Dialog.Portal;

const SheetOverlay = React.forwardRef<
	React.ElementRef<typeof Dialog.Overlay>,
	React.ComponentPropsWithoutRef<typeof Dialog.Overlay>
>(({ className, ...props }, ref) => (
	<Dialog.Overlay
		ref={ref}
		className={cn(
			"fixed inset-0 z-50 bg-black/40 backdrop-blur-sm",
			"data-[state=open]:animate-[overlay-in_200ms_ease-out]",
			"data-[state=closed]:animate-[overlay-out_200ms_ease-in]",
			className,
		)}
		{...props}
	/>
));
SheetOverlay.displayName = Dialog.Overlay.displayName;

interface SheetContentProps extends React.ComponentPropsWithoutRef<
	typeof Dialog.Content
> {
	side?: "top" | "right" | "bottom" | "left";
	title?: string;
}

const SheetContent = React.forwardRef<
	React.ElementRef<typeof Dialog.Content>,
	SheetContentProps
>(({ side = "right", className, children, title, ...props }, ref) => {
	return (
		<SheetPortal>
			<SheetOverlay />
			<Dialog.Content
				ref={ref}
				className={cn(
					"fixed z-50 bg-background shadow-lg transition ease-in-out overflow-y-auto w-[85%] max-w-sm p-8",
					"data-[state=open]:animate-[sheet-in-left_280ms_cubic-bezier(0.16,1,0.3,1)]",
					"data-[state=closed]:animate-[sheet-out-left_200ms_ease-in]",
					side === "right" &&
						"inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
					side === "left" &&
						"inset-y-0 left-0 h-full w-[85%] max-w-sm border-r bg-background shadow-xl",
					side === "top" &&
						"inset-x-0 top-0 border-b data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
					side === "bottom" &&
						"inset-x-0 bottom-0 border-t data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
					className,
				)}
				{...props}
			>
				<VisuallyHidden>
					<Dialog.Title>{title ?? "Dialog"}</Dialog.Title>
				</VisuallyHidden>
				{children}

				<SheetClose className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition">
					<X className="h-4 w-4" />
				</SheetClose>
			</Dialog.Content>
		</SheetPortal>
	);
});
SheetContent.displayName = Dialog.Content.displayName;

export { Sheet, SheetTrigger, SheetContent, SheetClose };
