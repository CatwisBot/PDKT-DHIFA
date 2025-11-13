import BackgroundMusic from "./components/BackgroundMusic";
import FloatingPetals from "./components/FloatingPetals";
import ScrollHint from "./components/ScrollHint";
import Scene1 from "./components/Scene1";
import Scene2 from "./components/Scene2";
import Scene3 from "./components/Scene3";
import Scene4 from "./components/Scene4";
import Scene5 from "./components/Scene5";
import Scene6 from "./components/Scene6";
import Scene7 from "./components/Scene7";
import Scene8 from "./components/Scene8";
import StartOverlay from "./components/StartOverlay";

export default function Page() {
	return (
		<main className="relative">
			{/* Global elements */}
					{/* Use your public/ audio file for both calm & emotional for simple crossfade */}
					<BackgroundMusic
						calmSrc="/Moavii - We Are (freetouse.com).mp3"
						emotionalSrc="/Moavii - We Are (freetouse.com).mp3"
						volume={0.35}
					/>
			<StartOverlay />
			<FloatingPetals count={28} speed={0.9} zIndex={20} direction="down" />
			<ScrollHint />

			{/* Scenes */}
			<Scene1 />
			<Scene2 />
			<Scene3 />
			<Scene4 />
			<Scene5 />
			<Scene6 />
			<Scene7 />
			<Scene8 whatsappLink="https://wa.me/62xxxxxxxxxx?text=%F0%9F%92%8C%20Halo%2C%20aku%20baca%20ceritamu..." />
		</main>
	);
}

