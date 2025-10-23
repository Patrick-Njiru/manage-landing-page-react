import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Reviews from "./components/Reviews";

export default function App() {
	return (
		<main>
			<Hero />
			<About />
			<Reviews />
			<CTA />
			<Footer />
		</main>
	);
}
