import Hero from "./Hero";
import Products from "./Products";
import Footer from "./Footer";

function Home() {
  return (
    <>
      <Hero />

      <section className="featured">
        <h1 className="section-title">Featured Products</h1>
        <Products limit={4} />
      </section>

      <Footer />
    </>
  );
}

export default Home;