import AnimatedCounter from "./components/AnimatedCounter";
import Navbar from "./components/Navbar";
import Contact from "./layout/Contact";
import FeatureCards from "./layout/FeatureCards";
import Footer from "./layout/Footer";
import Hero from "./layout/Hero";
import Showcase from "./layout/Showcase";
import TechStack from "./layout/TechStack";

const App = () => (
  <>
    <Navbar />
    <Hero />
    <AnimatedCounter />
    <Showcase />
    <FeatureCards />
    <TechStack />
    <Contact />
    <Footer />
  </>
);

export default App;
