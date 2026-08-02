interface animeCardProps {
	imageUrl: string;
	name: string;
	episodeNo: number | null;
	airingTime: string | null;
	airingDay: string;
	onClicked: () => void;
}

const AnimeCard = ({ data }: { data: animeCardProps }) => {
	return (
		<div
			onClick={data.onClicked}
			className="
				relative w-full h-[280px] rounded-2xl overflow-hidden cursor-pointer group
				transition-all duration-300
				shadow-[0_0_0_0_rgba(255,255,255,0)]
				hover:shadow-[0_0_15px_2px_rgba(255,255,255,0.15)]
			"
		>
			{/* Image */}
			<img
				src={data.imageUrl}
				className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
			/>

			{/* Vignette overlay */}
			<div className="absolute inset-0 bg-black/10 pointer-events-none" />

			{/* STRONG bottom vignette for text visibility */}
			<div
				className="
				absolute inset-x-0 bottom-0 h-1/2
				bg-gradient-to-b from-transparent via-black/40 to-black/80
				pointer-events-none
			"
			/>

			{/* Heart Icon */}
			<div
				className="
				absolute top-3 right-3 w-9 h-9 rounded-full
				bg-black/30 backdrop-blur-md
				flex items-center justify-center
			"
			>
				<img src="/icons/heart-outline.svg" className="w-5 h-5 opacity-90" />
			</div>

			{/* Bottom Content */}
			<div className="absolute bottom-3 left-3 text-white space-y-1 z-10">
				{/* Episode */}
				<div className="flex items-center gap-1 text-sm opacity-90">
					<img src="/icons/play.svg" className="w-3 h-3" />
					<span>Ep {data.episodeNo ?? "—"}</span>
				</div>

				{/* Title */}
				<div className="font-semibold text-lg leading-tight drop-shadow-sm">
					{data.name}
				</div>

				{/* Day */}
				<div className="flex items-center gap-1 text-sm opacity-80">
					<img src="/icons/calendar.svg" className="w-3 h-3" />
					<span>{data.airingDay}</span>
				</div>

				{/* Time */}
				<div className="flex items-center gap-1 text-sm opacity-80">
					<img src="/icons/clock.svg" className="w-3 h-3" />
					<span>{data.airingTime}</span>
				</div>
			</div>
		</div>
	);
};

export default AnimeCard;
