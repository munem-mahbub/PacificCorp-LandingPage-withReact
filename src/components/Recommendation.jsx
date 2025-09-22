import React from "react";
import BgImage from "../assets/BgImage.png";
import tickIcon from "../assets/tickIcon.svg";
import quoteIcon from "../assets/quoteIcon.png";

const Recommendation = () => {
  return (
    <>
      <div
        className="bg-cover bg-center rounded-[10px] w-full h-[587px]"
        style={{ backgroundImage: `url(${BgImage})` }}
      >
        <div className="flex justify-start items-center h-full ml-11.25">
          <div className="w-[447px] h-[492px] rounded-2xl bg-white px-[55px]">
            <div className="flex flex-col h-full justify-center items-start">
                <img src={quoteIcon} alt="" />
            <p className='text-[25px] font-semibold pt-5 pb-7.5 w-[356px]'>This platform is one of the best companies I have dealt with in Indonesia. They’re always happy to help, and i wouldn’t hesitate to recommend them.</p>
            <h5 className='text-xl font-bold'>Daniel Anderson</h5>
            <div className='flex items-center gap-2'>
                <img src={tickIcon} alt="" />
                <small>Verified customer</small>
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Recommendation;
