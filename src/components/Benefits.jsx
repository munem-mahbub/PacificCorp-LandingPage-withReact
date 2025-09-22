import React from "react";
import Flex from "./Flex";
import Box from "./Box";
import WorldIcon from "../assets/WorldIcon.png";
import HandIcon from "../assets/HandIcon.png";
import SecurityIcon from "../assets/SecurityIcon.png";
import CSIcon from "../assets/CSIcon.png";
import LikeIcon from "../assets/LikeIcon.png";

const Benefits = () => {
  return (
    <>
      <div>
        <div>
          <Flex>
            <Box
              className={
                "w-[370px] h-[350px] rounded-[10px] transition duration-300 hover:shadow-lg hover:scale-105 pt-12 pb-21.25"
              }
              classNameHidden="hidden"
              iconImg={WorldIcon}
              title="We’re unbiased"
              paragraph="Our online tools help you decide what product is best for you. We’re here to insurance plan you choose."
            />
            <Box
              className={
                "w-[370px] h-[350px] rounded-[10px] transition duration-300 hover:shadow-lg hover:scale-105 pt-12 pb-21.25"
              }
              classNameHidden="hidden"
              iconImg={HandIcon}
              title="We have the best prices"
              paragraph="Our insurance plans offers are priced the same everywhere else. We just make them easier for you to find."
            />
            <Box
              className={
                "w-[370px] h-[350px] rounded-[10px] transition duration-300 hover:shadow-lg hover:scale-105 pt-12 pb-21.25"
              }
              classNameHidden="hidden"
              iconImg={SecurityIcon}
              title="We’re your insurance advocate"
              paragraph="We will deal with the insurance companies for you, even after you’ve bought your plan."
            />
          </Flex>
        </div>
        <div className="flex justify-center items-center gap-11.25 pt-21.25">
          <Box
              className={
                "w-[370px] h-[350px] rounded-[10px] transition duration-300 hover:shadow-lg hover:scale-105 pt-12 pb-21.25"
              }
              classNameHidden="hidden"
              iconImg={CSIcon}
              title="We’re availabe 24/7"
              paragraph="We have your back 24/7 between our online chat function, email and telephone support."
            />
            <Box
              className={
                "w-[370px] h-[350px] rounded-[10px] transition duration-300 hover:shadow-lg hover:scale-105 pt-12 pb-21.25"
              }
              classNameHidden="hidden"
              iconImg={LikeIcon}
              title="We make insurance simple"
              paragraph="We’re commited to making applying for insurance as simple as can be for our customers."
            />
        </div>
      </div>
    </>
  );
};

export default Benefits;
