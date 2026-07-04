import LogoNoBorder from "@/assets/svgs/logo-no-border.svg";

const Home = () => {
	return (
		<div className="flex flex-col flex-1 items-center justify-center bg-background font-sans">
			<main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-background">
				<div className="flex flex-row items-center justify-center gap-[16px] md:gap-[32px]">
					<LogoNoBorder className="w-[64px] md:w-[128px]" />
					<h1 className="text-4xl font-bold leading-tight tracking-tight text-primary md:text-7xl">
						Clasiv
					</h1>
				</div>
			</main>
		</div>
	);
}

export default Home;
