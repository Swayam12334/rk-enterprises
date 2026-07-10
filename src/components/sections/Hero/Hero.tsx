import Container from "../../layout/Container";
import Section from "../../layout/Section";
import Button from "../../ui/Button";
import { heroData } from "../../../data/hero";
import heroImage from "../../../assets/hero.png";

function Hero() {
  return (
    <Section className="bg-gradient-to-br from-[#0B3C6D] via-[#155A9C] to-[#0F4C81] text-white overflow-hidden">
      <Container>
        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

          {/* Left Content */}
          <div>

            {/* Badge */}
            <div className="inline-flex items-center rounded-full bg-white/15 px-5 py-2 text-sm font-medium backdrop-blur-sm border border-white/20 shadow-lg">
              {heroData.badge}
            </div>

            {/* Heading */}
            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              {heroData.title}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg text-blue-100 leading-8 max-w-xl">
              {heroData.subtitle}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <Button>
                {heroData.primaryButton}
              </Button>

              <button className="rounded-xl border border-white px-6 py-3 font-semibold transition duration-300 hover:bg-white hover:text-[#0F4C81]">
                {heroData.secondaryButton}
              </button>

            </div>

          </div>

          {/* Right Image */}
          <div className="relative flex justify-center items-center">

            {/* Background Glow */}
            <div className="absolute h-96 w-96 rounded-full bg-blue-400/20 blur-3xl"></div>

            {/* Glass Card */}
            <div className="relative rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-2xl">

              <img
                src={heroImage}
                alt="RK Enterprises"
                className="w-full max-w-[500px] object-contain"
              />

            </div>

          </div>

        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">

          {heroData.stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/15 hover:shadow-2xl"
            >
              <h3 className="text-4xl font-bold text-white">
                {item.value}
              </h3>

              <p className="mt-2 text-blue-100">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </Container>
    </Section>
  );
}

export default Hero;