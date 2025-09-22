import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ReviewBox from './ReviewBox'
import Review1 from "../assets/Review1.png"
import Review2 from "../assets/Review2.png"
import Review3 from "../assets/Review3.png"
import Slider from "react-slick";

const ReviewSection = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1
  };
  return (
    <div className="px-4 py-10">
      <Slider {...settings}>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review1}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review2}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review3}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review2}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review1}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review3}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review2}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review1}
        customerName="Viola Manisa"
        />
        </div>
        <div>
          <ReviewBox 
        text="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
        customerPic={Review3}
        customerName="Viola Manisa"
        />
        </div>
      </Slider>
      </div>
  )
}

export default ReviewSection