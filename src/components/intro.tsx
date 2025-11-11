import { AnimatePresence } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

interface Onfinish {
	onFinish: () => void;
}
export default function IntroAnim({ onFinish }: Onfinish) {
	const greetings = useMemo(
		() => [
			"Hello",
			"नमस्ते",
			"Hola",
			"Bonjour",
			"Ciao",
			"Olá",
			"Здравствуйте",
			"Merhaba",
			"Γειά",
			"Hej",
			"Hallo",
			"Salam",
		],
		[]
	);

	const [index, setIndex] = useState(0);
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		if (index < greetings.length - 1) {
			const id = setInterval(() => {
				setIndex((i) => i + 1);
			}, 180);
			return () => clearInterval(id);
		} else {
			const t = setTimeout(() => {
				setIsVisible(false);
			}, 800);
			return () => clearTimeout(t);
		}
	}, [index, greetings.length]);

	return (
		<AnimatePresence onExitComplete={onFinish}>
			{isVisible && (
				<motion.div
					className="fixed inset-0 z-999 flex items-center justify-center bg-black text-white overflow-hidden"
					initial={{ y: 0 }}
					exit={{
						y: "-100%",
						transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
					}}
				>
					<motion.h1
						key={index}
						className="text-5xl md:text-7xl lg:text-8xl font-bold"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 20 }}
						exit={{ opacity: 0, y: -20 }}
						transition={{ duration: 0.12 }}
					>
						{greetings[index]}
					</motion.h1>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
