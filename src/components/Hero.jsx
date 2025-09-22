import React from "react";
import Button from "./Button";
import Banner from "../assets/Banner.png";
import CircleTop from "../assets/CircleTop.png";

const Hero = () => {
  return (
    <>
      <div className="flex justify-between mt-[130px]">
        <div>
          <h1 className="font-extrabold text-[70px] w-[680px]">
            We Are Ready To Make Your New Life Happier.
          </h1>
          <p className="w-[520px] my-[30px]">
            We work with several leading insurance companies to secure insurance
            coverages tailored to meet your needs.
          </p>
          <Button>Get a consultation</Button>
        </div>
        <div className="absolute top-40 right-0">
          <img src={Banner} alt="Banner image" />
        </div>
      </div>
    </>
  );
};

export default Hero;
