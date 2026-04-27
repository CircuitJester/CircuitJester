import Header from "./components/Header";
import Hero from "./components/Hero";
import Overview from "./sections/Overview";
import Stack from "./sections/Stack";
import Timeline from "./sections/Timeline";
import Projects from "./sections/Projects";
import Gallery from "./sections/Gallery";
import Specs from "./sections/Specs";
import Console from "./sections/Console";
import Contact from "./sections/Contact";
import "./App.css";

function App() {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Header />
      <main className="max-w-screen-2xl mx-auto">
        <Hero />
        <Overview />
        <Stack />
        <Timeline />
        <Projects />
        <Gallery />
        <Specs />
        <Console />
        <Contact />
      </main>
    </div>
  );
}

export default App;
