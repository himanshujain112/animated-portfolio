import { useEffect, useState } from "react";

export default function CustomCursor() {
	const [pos, setPos] = useState({ x: 0, y: 0 });
	// const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const moveHandler = (e: MouseEvent) => {
			setPos({ x: e.clientX, y: e.clientY });
		};

		// const enterHandler = () => setIsVisible(true);
		// const leaveHandler = () => setIsVisible(false);

		window.addEventListener("mousemove", moveHandler);
		// window.addEventListener("mouseenter", enterHandler);
		// window.addEventListener("mouseleave", leaveHandler);

		return () => {
			window.removeEventListener("mousemove", moveHandler);
			// window.removeEventListener("mouseenter", enterHandler);
			// window.removeEventListener("mouseleave", leaveHandler);
		};
	}, []);
	return (
		<div
			className={`pointer-events-none fixed top-0 left-0 z-999 
                
			}`}
			style={{ transform: `translate(${pos.x - 40}px, ${pos.y - 40}px)` }}
		>
			<div className="w-20 h-20 rounded-full bg-linear-to-r from-pink-500 to-blue-500 blur-lg opacity-40 " />
		</div>
	);
}
