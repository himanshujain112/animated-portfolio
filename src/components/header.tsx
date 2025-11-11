import { useEffect, useRef, useState } from "react";
import Logo from "../assets/react.svg";
import { IoMenu } from "react-icons/io5";
import OverlayMenu from "./ui/overlayMenu";

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isVisible, setIsVisible] = useState(true);
	const [forceVisible, setForceVisible] = useState(false);

	const lastScrollY = useRef(0);
	const timerId = useRef<number>(null);

	useEffect(() => {
		const homeSection = document.querySelector("#home");
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setForceVisible(true);
					setIsVisible(true);
				} else {
					setForceVisible(false);
				}
			},
			{ threshold: 0.1 }
		);
		if (homeSection) observer.observe(homeSection);
		return () => {
			if (homeSection) observer.unobserve(homeSection);
		};
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			if (forceVisible) {
				setIsVisible(true);
				return;
			}
			const currentScrollY = window.scrollY;
			if (currentScrollY > lastScrollY.current) {
				setIsVisible(false);
			} else {
				setIsVisible(true);
			}

			if (timerId.current) clearTimeout(timerId.current);
			timerId.current = setTimeout(() => {
				setIsVisible(false);
			}, 3000);
			lastScrollY.current = currentScrollY;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
			if (timerId.current) clearTimeout(timerId.current);
		};
	}, [forceVisible]);

	function onCloseMenu() {
		setIsMenuOpen(false);
	}

	return (
		<>
			<nav
				className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${
					isVisible ? "translate-y-0" : "-translate-y-full"
				}`}
			>
				<div className="flex items-center space-x-2">
					<img src={Logo} alt="logo" className="w-8 h-8" />
					<div className="text-2xl sm:text-xl font-bold text-white">
						AnimPortfolio
					</div>
				</div>
				<div className="block lg:absolute lg:left-1/2 lg:transform lg:translate-x-1/2">
					<button
						onClick={() => setIsMenuOpen(true)}
						className="text-white text-3xl focus:outline-none"
						aria-label="open Menu"
					>
						<IoMenu />
					</button>
				</div>
				<div className=" hidden lg:block">
					<a
						href="#contact"
						className="bg-linear-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg border-2 hover:opacity-85 transition-opacity duration-300"
					>
						Connect with me
					</a>
				</div>
			</nav>
			<OverlayMenu isOpen={isMenuOpen} onClose={onCloseMenu} />
		</>
	);
}
