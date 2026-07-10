import Container from "../../layout/Container";
import Section from "../../layout/Section";
import AboutFeature from "./AboutFeature";
import { aboutData } from "../../../data/about";

function About() {
  return (
    <Section className="bg-white py-20">
      <Container>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Side - Image */}
          <div className="flex justify-center">
            <div className="flex h-[450px] w-full max-w-md items-center justify-center rounded-3xl border border-gray-200 bg-gray-100 shadow-lg">
              <p className="text-center text-lg font-medium text-gray-500">
                RK Enterprises
                <br />
                Shop Image
                <br />
                (Coming Soon)
              </p>
            </div>
          </div>

          {/* Right Side - Content */}
          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0B3C6D]">
              About RK Enterprises
            </span>

            <h2 className="mt-6 text-4xl font-bold text-[#0B3C6D]">
              {aboutData.title}
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              {aboutData.description}
            </p>

            <div className="mt-8 space-y-4">
              {aboutData.features.map((feature) => (
                <AboutFeature key={feature} text={feature} />
              ))}
            </div>

          </div>

        </div>

      </Container>
    </Section>
  );
}

export default About;