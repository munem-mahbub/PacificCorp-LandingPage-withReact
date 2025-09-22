import { useState } from "react";
import "./App.css";
import Container from "./components/Container";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import MidBlock from "./components/MidBlock";
import Box from "./components/Box";
import HouseIcon from "../src/assets/HouseIcon.png";
import ServiceContainer from "./components/ServiceContainer";
import Recommendation from "./components/Recommendation";
import Benefits from "./components/Benefits";
import AdviceBox from "./components/AdviceBox";
import ReviewSection from "./components/ReviewSection";
import EmailSection from "./components/EmailSection";
import FooterSection from "./components/FooterSection";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Container>
        <NavBar className="relative" />
        <Hero />
        <MidBlock className="mb-12"
          title="OUR SERVICES"
          slogan="Insurance made simple for you"
          info="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs."
        />
        <ServiceContainer/>
        <Recommendation/>
        <MidBlock className="!mt-[130px] mb-12"
          title="YOUR BENEFITS"
          slogan="We’re Your Right Insurance Advocate"
          info="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs."
        />
        <Benefits/>
        <MidBlock className="mb-12"
          title="OUT TIPS FOR YOU"
          slogan="Reinventing Your Protection"
          info="We share common trends, strategies ideas, opinion, short & long stories from the team behind company"
        />
        <AdviceBox/>
        <MidBlock className="mb-12"
          title="TESTIMONIAL"
          slogan="What Our Customer Have To Says"
          info="We share common trends, strategies ideas, Opinion, short & log
stories from the team behind company"
        />
        <ReviewSection/>
      </Container>
      <EmailSection className="w-full py-[130px]"/>
      <Container>
        <FooterSection/>
      </Container>
    </>
  );
}

export default App;
