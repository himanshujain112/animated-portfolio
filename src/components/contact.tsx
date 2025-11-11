import { motion } from "framer-motion";
import ParticlesBackground from "./anim/startAnim";
import ContactForm from "./forms/contactForm";
import astro from "../assets/floating-astro.png";

const ContactComponent = () => {
	return (
		<section
			id="contact"
			className="w-full min-h-screen relative bg-black overflow-hidden"
		>
			<ParticlesBackground />
			<div className="flex flex-col md:flex-row gap-20 py-20 px-6 md:px-20 text-white items-center justify-around ">
				<motion.div
					className="w-full md:w-1/2 shadow-lg flex justify-center"
					variants={{
						hidden: { opacity: 0, x: -50 },
						visible: {
							opacity: 1,
							x: 0,
							transition: {
								duration: 1,
								ease: "easeOut",
							},
						},
					}}
					initial="hidden"
					whileInView="visible"
					viewport={{ amount: 0.4 }} // triggers every time ~40% is visible
					animate={{
						y: [0, -20, 0],
					}}
					transition={{
						y: {
							duration: 2,
							repeat: Infinity,
							repeatType: "loop",
							ease: "easeInOut",
						},
					}}
				>
					<img
						className="w-72 md:w-140"
						src={astro}
						width={560}
						height={560}
						alt="astronaut"
					/>
				</motion.div>
				<motion.div
					className="w-full md:w-1/2 flex-col p-8 bg-white/5 rounded-2xl shadow-lg border border-white/10"
					initial={{ opacity: 0, x: 50 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ amount: 0.4 }}
					transition={{ duration: 1, ease: "easeOut" }}
				>
					<h2 className="font-bold text-3xl mb-6">Let's Connect</h2>
					<ContactForm />
				</motion.div>
			</div>
		</section>
	);
};

export default ContactComponent;
