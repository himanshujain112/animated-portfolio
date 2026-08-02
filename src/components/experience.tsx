import AnimeCard from "./animeCard";

const animeData = {
	imageUrl:
		"https://cdn.displate.com/artwork/460x640/2025-02-24/7f4304e7-bab6-4fe8-9ed9-b21790c11f5f.jpg",
	name: "Sample Anime",
	episodeNo: 12,
	airingTime: "10:00 AM",
	airingDay: "Monday",
	onClicked: () => {
		console.log("Anime card clicked");
	},
};
const ExperienceSection = () => {
	return (
		<section className="min-h-screen w-full bg-black flex ">
			<div>
				<h2>Experience is necessary!</h2>
				
				<AnimeCard data={animeData} />
			</div>
		</section>
	);
};

export default ExperienceSection;
