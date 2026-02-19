import { ThemeProvider } from "@/providers/theme-provider";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";

import "@/app/ui/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${inter.className} min-h-screen bg-background text-foreground`}
			>
				<Navbar />
				<ThemeProvider>{children}</ThemeProvider>
			</body>
		</html>
	);
}
