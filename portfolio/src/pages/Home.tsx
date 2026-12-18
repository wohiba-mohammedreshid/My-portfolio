import Hero from "../sections/Hero";
import HomeSections from "../sections/HomeSections";

function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <HomeSections />
    </main>
  );
}

export default Home;
