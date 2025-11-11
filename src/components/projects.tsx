import { useEffect, useMemo, useRef, useState } from "react";
import nanoPC from "../assets/nanoPC.png";
import nanoMob from "../assets/nanoMob.png";
import hackPc from "../assets/hackleaguePC.png";
import hackMob from "../assets/hackleagueMob.jpeg";
import stackMob from "../assets/stackeventsMob.png";
import stackPc from "../assets/stackeventsPC.png";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { motion } from "framer-motion";
const useIsMobile = (query = "(max-width: 639px)") => {
	const [isMobile, setIsMobile] = useState(
		typeof window !== "undefined" && window.matchMedia(query).matches
	);

	useEffect(() => {
		if (typeof window === "undefined") return;
		const mql = window.matchMedia(query);
		const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);

		mql.addEventListener("change", handler);
		setIsMobile(mql.matches);
		return () => mql.removeEventListener("change", handler);
	}, [query]);
	return isMobile;
};

export default function ProjectsSection() {
	const isMobile = useIsMobile();
	const sceneRef = useRef(null);

	const projects = useMemo(
		() => [
			{
				title: "NanoShots",
				link: "https://www.nanoshots.app",
				bgColor: "#0d4d3d",
				image: isMobile ? nanoMob : nanoPC,
			},
			{
				title: "HackLeague - AI Discord Bot",
				link: "https://github.com/himanshujain112/HackLeague",
				bgColor: "#3884d3",
				image: isMobile ? hackMob : hackPc,
			},
			{
				title: "StackEvents",
				link: "https://github.com/himanshujain112/Stackevents",
				bgColor: "#dc9317",
				image: isMobile ? stackMob : stackPc,
			},
		],
		[isMobile]
	);

	const { scrollYProgress } = useScroll({
		target: sceneRef,
		offset: ["start start", "end end"],
	});

	const thresholds = projects.map((_, i) => (i + 1) / projects.length);
	const [activeIndex, setActiveIndex] = useState(0);

	useMotionValueEvent(scrollYProgress, "change", (v) => {
		let idx = thresholds.findIndex((t) => v <= t);
		if (idx === -1) idx = projects.length - 1;
		if (idx !== activeIndex) setActiveIndex(idx);
	});

	const activeProject = projects[activeIndex];

	return (
		<section
			id="projects"
			ref={sceneRef}
			className="relative text-white"
			style={{
				height: `${100 * projects.length}vh`,
				backgroundColor: activeProject.bgColor,
				transition: "background-color 400ms ease",
			}}
		>
			<div className=" sticky top-0 flex flex-col h-screen items-center justify-center">
				<h2
					className={`text-3xl font-semibold z-10 text-center ${
						isMobile ? "mt-4" : "mt-8"
					}`}
				>
					My Work
				</h2>
				<div
					className={`relative w-full flex-1 flex items-center justify-center ${
						isMobile ? "-mt-4" : ""
					}`}
				>
					{projects.map((project, index) => (
						<div
							key={project.title}
							className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
								activeIndex === index
									? "opacity-100 z-20"
									: "opacity-0 z-0 sm:z-10"
							}`}
							style={{ width: "85%", maxWidth: "1200px" }}
						>
							<AnimatePresence mode="wait">
								{activeIndex === index && (
									<motion.h3
										key={project.title}
										initial={{ opacity: 0, y: -30 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: 30 }}
										transition={{ duration: 0.5, ease: "easeOut" }}
										className={`block text-center text-[clamp(2rem,6vw,5rem)] text-white/95 sm:absolute sm:-top-20 sm:left-[35%] lg:left-[-5%] sm:mb-0 italic font-semibold ${
											isMobile ? "-mt-24" : ""
										}`}
										style={{
											zIndex: 5,
											textAlign: isMobile ? "center" : "left",
										}}
									></motion.h3>
								)}
							</AnimatePresence>

							<div
								className={`relative w-full overflow-hidden bg-black/20 shadow-2xl 
                                md:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7)] ${
																	isMobile
																		? "mb-6 rounded-lg"
																		: "mb-10 sm:mb-12 rounded-xl"
																}
                                                                h-[62vh] sm:h=[66vh]`}
								style={{ zIndex: 10, transition: "box-shadow 250ms ease" }}
							>
								<img
									src={project.image}
									alt={project.title}
									className="w-full h-full object-cover drop-shadow-xl md:drop-shadow-2xl"
									style={{
										position: "relative",
										zIndex: 10,
										filter: "drop-shadow(0,16px 40px rgba(0,0,0,0.65)",
										transition: "filter 200ms ease",
									}}
									loading="lazy"
								/>
								<div
									className="pointer-events-none absolute inset-0"
									style={{
										zIndex: 11,
										background:
											"linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)",
									}}
								/>
							</div>
						</div>
					))}
				</div>
				<div className={`absolute ${isMobile ? "bottom-20" : "bottom-10"}`}>
					<a
						href={activeProject?.link}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-block px-6 py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition-all"
						aria-label={`view ${activeProject.title}`}
					>
						View Project
					</a>
				</div>
			</div>
		</section>
	);
}
