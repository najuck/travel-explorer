import Hero from "../components/Hero";
import PackageCard from "../components/PackageCard";
import packages from "../data/packages";
import Stats from "../components/Stats";
function Home() {
  return (
    <>
  <Hero />

  <Stats />

  <section className="packages-section">
    <h1 className="heading">Popular Packages</h1>

    <div className="cards">
      {packages.map((travel) => (
        <PackageCard key={travel.id} travel={travel} />
      ))}
    </div>
  </section>
</>
  );
}

export default Home;