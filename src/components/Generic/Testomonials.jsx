import { useEffect, useRef, useState } from "react";
import img4 from "/images/about-4.webp";
import img5 from "/images/about-4.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Star } from "lucide-react";
import TestimonialCard from "./TestimonialCard";

function Nextarrow() {
  return <div className="hidden"></div>;
}
function Prevarrow() {
  return <div className="hidden"></div>;
}
export default function Hero() {
  const images = useRef(null);
  const imgCont = useRef(null);
  const testimonials = [
    {
      id: 2,
      name: "Nick",
      role: "Architect",
      rating: 5,
      text: "Outstanding work! The team delivered exactly what we needed and exceeded our expectations in every way.",
      avatar: "/images/nick.webp",
      className: "l-images2",
    },
    {
      id: 1,
      name: "John Doe",
      role: "UI UX Designer",
      rating: 5,
      text: "I have been extremely happy with the results of working with the creative agency and I would highly recommend them to anyone who is looking for high-quality design and development services.",
      avatar: "/images/john-doe.webp",
      className: "l-images",
    },
    {
      id: 4,
      name: "Nina",
      role: "Designer",
      rating: 5,
      text: "Professional, creative, and reliable. They transformed our vision into reality with exceptional attention to detail.",
      avatar: "/images/nina.webp",
      className: "r-images",
    },
    {
      id: 5,
      name: "Tom",
      role: "Engineer",
      rating: 5,
      text: "Excellent communication and top-notch technical skills. The project was completed on time and within budget.",
      avatar: "/images/tom.webp",
      className: "r-images2",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(".image", {
      scale: 1.23,
      scrollTrigger: {
        trigger: ".img-cont",
        start: "top+=60 top",
        end: `bottom+=600 bottom`,
        scrub: 1,
      },
    });
    gsap.to(".r-images", {
      x: -230,
      duration: 3,
      scrollTrigger: {
        trigger: ".img-cont",
        start: "top+=100 top",
        end: `bottom+=400 bottom`,
        scrub: 1,
      },
    });
    gsap.to(".r-images2", {
      x: -350,
      scrollTrigger: {
        trigger: ".img-cont",
        start: "top+=50 top",
        end: `bottom+=400 bottom`,
        scrub: 1,
      },
    });
    gsap.to(".l-images", {
      x: 230,

      duration: 3,
      scrollTrigger: {
        trigger: ".img-cont",
        start: "top+=100 top",
        end: `bottom+=400 bottom`,
        scrub: 1,
      },
    });
    gsap.to(".l-images2", {
      x: 350,
      scrollTrigger: {
        trigger: ".img-cont",
        start: "top+=50 top",
        end: `bottom+=400 bottom`,
        scrub: 1,
      },
    });
    gsap.to(".heading", {
      y: 145,
      scrollTrigger: {
        trigger: ".img-cont",
        start: "top+=50 top",
        end: `bottom+=600 bottom`,
        scrub: 1,
      },
    });
  }, []);

  return (
    <section className={`w-full py-8 h-screen relative`}>
      <div
        ref={imgCont}
        className="absolute inset-0 flex items-center justify-center w-full h-screen px-16 overflow-x-hidden img-cont sm:overflow-x-visible"
      >
        <div className="l-images2 translate-x-14 w-[34%] h-[350px]  sm:w-[19%] xl:w-[250px] rounded-2xl shadow-xl z-10 hover:z-50 transition-all duration-300 ease-in-out ">
          <TestimonialCard testimonial={testimonials[0]} />
        </div>
        <div className="l-images  md:mr-32 w-[50%] h-[400px]  sm:w-[27%] xl:w-[270px] rounded-2xl shadow-xl z-20 hover:z-50 transition-all duration-300 ease-in-out">
          <TestimonialCard testimonial={testimonials[1]} />
        </div>
        <div
          ref={images}
          className=" image lg:w-[320px] lg:h-[600px] md:w-[260px] md:h-[500px] w-[180px] h-[360px] absolute z-30 rounded-3xl border-[6px] md:border-[8px] border-black bg-cover bg-center "
          style={{ background: `url(/videos/testimonial-video.mp4)` }}
        >
          <div className="w-[28%] h-[18px] rounded-b-xl bg-black mx-auto"></div>
          <video
            className="absolute inset-0 object-cover w-full h-full rounded-2xl"
            autoPlay
            loop
            muted
            controls
            src="/videos/testimonial-video.mp4"
          ></video>
        </div>
        <div
          className="r-images md:ml-32 w-[50%] h-[400px] sm:w-[27%] xl:w-[270px] rounded-2xl shadow-xl z-20 hover:z-50 transition-all duration-300 ease-in-out "
          src={img4}
          alt=""
        >
          <TestimonialCard testimonial={testimonials[2]} />
        </div>
        <div
          className="r-images2 -translate-x-14 w-[34%] h-[350px]  sm:w-[19%] xl:w-[250px] rounded-2xl shadow-xl z-10 hover:z-50 transition-all duration-300 ease-in-out "
          src={img5}
          alt=""
        >
          <TestimonialCard testimonial={testimonials[3]} />
        </div>
      </div>
      <div className="flex items-end justify-center h-screen ">
        <h1 className="bg-clip-text text-transparent opacity-20 bg-gradient-to-r from-red-500 to-[#ff9634] heading md:pb-0 pb-24 lg:text-[300px] md:text-[250px] text-[110px] font-bold">
          Clients
        </h1>
      </div>
    </section>
  );
}
