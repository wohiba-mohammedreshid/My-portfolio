import GitHubProfile from "../components/GitHubProfile";
import About from "./About";
import Contact from "./Contact";
import Journey from "./Journey";
import Playground from "./Playground";
import Projects from "./Projects";
import Skills from "./Skills";

function HomeSections() {
  return (
    <>
      <About />
      <Skills />
      <Projects />
      <Journey />
      <GitHubProfile />
      <Playground />
      <Contact />
    </>
  );
}

export default HomeSections;
