import PageLayout from "../../components/layout/PageLayout";
import Hero from "../../components/sections/Hero/Hero";
import Products from "../../components/sections/Products/Products";
import WhyChooseUs from "../../components/sections/WhyChooseUs/WhyChooseUs";
import Brands from "../../components/sections/Brands/Brands";
import About from "../../components/sections/About/About";
function Home() {
  return (
    <PageLayout>
      <Hero />
      <Products />
      <WhyChooseUs />
      <Brands />
      <About />
    </PageLayout>
  );
}

export default Home;