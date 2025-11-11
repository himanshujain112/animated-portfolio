import { DiNodejsSmall } from "react-icons/di";
import { FaJs, FaReact } from "react-icons/fa6";
import { motion, useMotionValue } from "framer-motion";
import {
	SiDocker,
	SiFastapi,
	SiMongodb,
	SiNextdotjs,
	SiPostgresql,
	SiPython,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";
import { useEffect, useRef, useState } from "react";

export default function MySkills() {
	const skills = [
		{ icon: <FaJs />, name: "JavaScript" },
		{ icon: <FaReact />, name: "React" },
		{ icon: <SiNextdotjs />, name: "Next.js" },
		{ icon: <SiTypescript />, name: "TypeScript" },
		{ icon: <SiTailwindcss />, name: "Tailwind CSS" },
		{ icon: <SiFastapi />, name: "FastAPI" },
		{ icon: <SiPython />, name: "Python" },
		{ icon: <SiDocker />, name: "Docker" },
		{ icon: <DiNodejsSmall />, name: "Node.js" },
		{ icon: <SiMongodb />, name: "MongoDB" },
		{ icon: <SiPostgresql />, name: "Postgresql" },
	];

	const repeated = [...skills, ...skills];

	const [dir, setDir] = useState(-1);
	const [active, setActive] = useState(false);
	const sectionRef = useRef(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const touchY = useRef<number | null>(null);
	const x = useMotionValue(0);

	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;

		const io = new IntersectionObserver(
			([entry]) => {
				setActive(entry.isIntersecting && entry.intersectionRatio > 0.1);
			},
			{ threshold: [0.1] }
		);
		io.observe(el);

		return () => io.disconnect();
	}, []);

	useEffect(() => {
		if (!active) return;

		const onWheel = (e: WheelEvent) => setDir(e.deltaY > 0 ? -1 : 1);
		const onTouchStart = (e: TouchEvent) =>
			(touchY.current = e.touches[0].clientY);
		const onTouchMove = (e: TouchEvent) => {
			if (touchY.current == null) return;
			const delta = e.touches[0].clientY - touchY.current;
			setDir(delta > 0 ? 1 : -1);
			touchY.current = e.touches[0].clientY;
		};
		window.addEventListener("wheel", onWheel, { passive: true });
		window.addEventListener("touchstart", onTouchStart);
		window.addEventListener("touchmove", onTouchMove);
	}, [active]);

	useEffect(() => {
		let id: number;
		let last = performance.now();
		const SPEED = 80;
		const tick = (now: DOMHighResTimeStamp) => {
			const dt = (now - last) / 1000;
			last = now;
			let next = x.get() + SPEED * dir * dt;
			if (!trackRef.current) {
				id = requestAnimationFrame(tick);
				return;
			}
			const loop = trackRef.current?.scrollWidth / 2 || 0;

			if (loop) {
				if (next <= -loop) next += loop;
				else if (next >= 0) next -= loop;
			}
			x.set(next);
			id = requestAnimationFrame(tick);
		};
		id = requestAnimationFrame(tick);

		return () => cancelAnimationFrame(id);
	}, [dir, x]);

	return (
		<section
			id="skills"
			ref={sectionRef}
			className=" relative bg-black text-white overflow-hidden h-1/2 w-full pb-8 flex flex-col items-center justify-center"
		>
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse" />
				<div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
			</div>

			<motion.h2
				className="text-4xl mt-5 sm:text-4xl font-bold bg-clip-text text-transparent bg-linear-to-r from-{#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
				initial={{ opacity: 0, y: -30 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.1, duration: 0.5 }}
			>
				My Skills
			</motion.h2>
			<motion.p
				className="mt-2 mb-8 text-white/90 text-base sm:text-lg z-10"
				initial={{ opacity: 0, y: -10 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
			>
				Modern Applications | Modern Tech
			</motion.p>

			<div className="relative w-full overflow-hidden">
				<motion.div
					ref={trackRef}
					style={{ x, whiteSpace: "nowrap", willChange: "transform" }}
					className="flex gap-10 text-5xl text-[#1cd8d2]"
				>
					{repeated.map((s, i) => (
						<div
							key={i}
							className="flex flex-col items-center gap-2 min-w-[120px]"
							aria-label={s.name}
							title={s.name}
						>
							<span className="hover:scale-125 transition-transform duration-300">
								{s.icon}
							</span>
							<p className="text-sm ">{s.name}</p>
						</div>
					))}
				</motion.div>
			</div>
		</section>
	);
}
