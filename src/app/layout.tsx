import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
	variable: "--font-sora",
	subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Clasiv",
	description: "All your classes in one place",
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode; }>) => {
	return (
		<html
			lang="en"
			className={`${sora.variable} ${jetbrainsMono.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col">
				{children}
			</body>
		</html>
	);
}

export default RootLayout;
