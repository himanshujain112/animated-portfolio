import { useEffect, useRef } from "react";

export default function ParticlesBackground() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
		if (!ctx) return;

		const cw = window.innerWidth;
		const ch = window.innerHeight;
		canvas.width = cw;
		canvas.height = ch;
		let particles: Particle[] = [];
		const particleCount = 50;
		const colors = ["rgba(255,255, 255,0.7)"];

		class Particle {
			x: number;
			y: number;
			vx: number;
			vy: number;
			radius: number;
			colors: string;

			constructor() {
				this.x = Math.random() * cw;
				this.y = Math.random() * ch;
				this.radius = Math.random() * 2 + 1;
				this.colors = colors[Math.floor(Math.random() * colors.length)]; //random selection of color
				this.vx = (Math.random() - 0.5) * 0.5;
				this.vy = (Math.random() - 0.5) * 0.5;
			}

			draw() {
				ctx.beginPath();
				ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
				ctx.shadowBlur = 10;
				ctx.shadowColor = this.colors;
				ctx.fillStyle = this.colors;
				ctx.fill();
			}

			update() {
				this.x += this.vx;
				this.y += this.vy;

				if (this.x < 0) this.x = cw;
				if (this.x > cw) this.x = 0;
				if (this.y < 0) this.y = ch;
				if (this.y > ch) this.y = 0;

				this.draw();
			}
		}

		function createParticles() {
			particles = [];
			for (let i = 0; i < particleCount; i++) {
				particles.push(new Particle());
			}
		}

		function handleResize() {
			canvas!.width = window.innerWidth;
			canvas!.height = window.innerHeight;
			createParticles();
		}

		handleResize();
		window.addEventListener("resize", handleResize);

		let animationId: number;
		function animate() {
			ctx.clearRect(0, 0, canvas!.width, canvas!.height);
			particles.forEach((p) => p.update());
			animationId = requestAnimationFrame(animate);
		}
		animate();

		return () => {
			cancelAnimationFrame(animationId);
		};
	}, []);

	return (
		<canvas
			className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
			ref={canvasRef}
		></canvas>
	);
}
