import SocialIcons from "./ui/socials";

const FooterComp = () => {
	return (
		<footer className="bg-black relative overflow-hidden">
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_70%_35%,rgba(13,88,204,0.35),transparent_70%)]" />
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.30),transparent_70%)]" />
			<div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-10 py-16 md:py-20 flex flex-col items-center text-center space-y-6">
				<h2 className="w-full text-2xl font-bold select-none md:text-5xl">Himanshu Jain</h2>
				<div className="h-[3px] w-24 md:w-32 rounded-full bg-linear-to-r from-[#0D58CC] via-cyan-300 to-emerald-400" />
				<SocialIcons />
				<p className="text-gray-300 italic max-w-xl select-none">
					“Success is when preparation meets opportunity.”
				</p>
				<p className="text-xs text-gray-400">
					© Himanshu Jain. All Rights Reserved.
				</p>
			</div>
		</footer>
	);
};

export default FooterComp;
