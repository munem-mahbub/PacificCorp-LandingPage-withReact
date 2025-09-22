import React from "react";

const MidBlock = ({ title, slogan, info, className }) => {
  return (
    <>
      <div className={`flex flex-col justify-center items-center mt-[272px] text-center ${className}`}>
        <h5
          className={`text-[#89D32A] font-bold text-[16px] pb-5 border-b-2 border-dashed border-black w-[262px] `}
        >
          {title}
        </h5>
        <h2 className={`font-bold text-[40px] py-[30px] w-[800px]`}>
          {slogan}
        </h2>
        <p className={`text-[16px] w-[602px]`}>{info}</p>
      </div>
    </>
  );
};

export default MidBlock;
