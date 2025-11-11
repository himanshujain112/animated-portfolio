import { useState } from "react";
import "./App.css";
import CustomCursor from "./components/anim/customCursor";
import HeaderComponent from "./components/header";
import HeroSection from "./components/hero";
import IntroAnim from "./components/intro";
import About from "./components/about";
import MySkills from "./components/skills";
import ProjectsSection from "./components/projects";
import ContactComponent from "./components/contact";
import FooterComp from "./components/footer";
import ExperienceSection from "./components/experience";

function App() {
	const [introFinish, setIntroFinish] = useState(false);
	return (
		<>
			{!introFinish && <IntroAnim onFinish={() => setIntroFinish(true)} />}
			{introFinish && (
				<div className=" gradient text-white">
					<CustomCursor />
					<HeaderComponent />
					<HeroSection />
					<About />
					<MySkills />
					<ProjectsSection />
					<ExperienceSection />
					<ContactComponent />
					<FooterComp />
				</div>
			)}
		</>
	);
}

export default App;
