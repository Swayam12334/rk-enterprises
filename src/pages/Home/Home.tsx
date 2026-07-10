import PageLayout from "../../components/layout/PageLayout";
import Hero from "../../components/sections/Hero/Hero";
import Products from "../../components/sections/Products/Products";

function Home() {
  return (
    <PageLayout>
      <Hero />
      <Products />
    </PageLayout>
  );
}

export default Home;