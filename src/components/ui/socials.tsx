import { motion, type Variants } from "framer-motion";
import { FaXTwitter, FaInstagram, FaLinkedin } from "react-icons/fa6";

const socials = [
	{
		Icon: FaXTwitter,
		label: "X",
		href: "https://x.com/thecodemeow",
	},
	{
		Icon: FaInstagram,
		label: "Instagram",
		href: "https://www.instagram.com/himanshu_jain112/",
	},
	{
		Icon: FaLinkedin,
		label: "Linkedin",
		href: "https://www.linkedin.com/in/himanshu-jain112/",
	},
];

const glowVariants: Variants = {
	initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
	hover: {
		scale: 1.2,
		y: -3,
		filter:
			"drop-shadow(0 0 8px rgba(13,88,284,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
		transition: { type: "spring", stiffness: 300, damping: 15 },
	},
	tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } },
};

const SocialIcons = () => {
	return (
		<div className="mt-8 flex gap-5 text-2xl md:text-3xl justify-center lg:justify-start">
			{socials &&
				socials.map(({ Icon, label, href }) => (
					<motion.a
						href={href}
						key={label}
						target="_blank"
						aria-label={label}
						rel="noopener noreferrer"
						variants={glowVariants}
						initial="initial"
						whileHover="hover"
						whileTap="tap"
						className="text-gray-300"
					>
						<Icon />
					</motion.a>
				))}
		</div>
	);
};

export default SocialIcons;
