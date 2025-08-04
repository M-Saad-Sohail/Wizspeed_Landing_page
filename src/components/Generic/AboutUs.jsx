import { useEffect, useRef, useState } from "react";

const AboutUsCard = ({ data, index }) => {
  return (
    <div className="h-full p-4 pb-20">
      <div
        className={`about-card h-full bg-dashboard-card rounded-3xl p-8 shadow-xl border bg-gradient-to-br to-orange-400 from-red-500 transition-all duration-700 ease-out transform `}
      >
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <div className="flex items-center justify-center flex-shrink-0 w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl">
            <div className="flex items-center justify-center w-12 h-12 bg-black/30 rounded-xl">
              <span className="text-xl font-bold text-white">{index + 1}</span>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h3 className="mb-3 text-2xl font-bold text-white">{data.title}</h3>
            <p className="leading-relaxed text-white">{data.description}</p>
          </div>
        </div>
        <div className="flex justify-center w-[500px] items-start mx-auto h-[500px]">
          <img className="object-cover " src={data.imgsrc} alt="" />
        </div>
      </div>
    </div>
  );
};

const AboutUs = () => {
  const [activeCard, setActiveCard] = useState(0);
  const containerRef = useRef(null);

  const aboutUsData = [
    {
      title: "Professional Experts",
      description:
        "Our team of experts is passionate about innovation and is well-versed in emerging problems, enabling you to tackle any problem efficiently.",
      imgsrc: "/images/about-1.webp",
    },
    {
      title: "Proven Results",
      description:
        "Relying on us means getting measurable success and growth. Our experts leave no stone unturned to ensure good returns from investment in your project.",
      imgsrc: "/images/about-2.webp",
    },
    {
      title: "High-Quality Services",
      description:
        "Since we offer tried-and-tested solutions you can find unparalleled services related to digital marketing and web designing under one roof.",
      imgsrc: "/images/about-3.webp",
    },
    {
      title: "Customer Support",
      description:
        "Our support team is ready to assist you 24/7. You can resolve your queries and get updated on your projects anytime.",
      imgsrc: "/images/about-4.webp",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = window.scrollY + rect.top - vh * 0.3;
      const endY = startY + rect.height - vh * 0.7;
      const raw = (window.scrollY - startY) / (endY - startY);
      const clamped = Math.max(0, Math.min(1, raw));
      const floatIdx = clamped * aboutUsData.length;
      setActiveCard(Math.floor(floatIdx));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [aboutUsData.length]);

  const totalHeight = (aboutUsData.length - 1) * 100 + 100;

  return (
    <div className="about-us bg-[#121212]">
      <div className="container px-6 mx-auto">
        <div className="mb-16 text-center head-cont">
          <div className="inline-flex items-center gap-3 px-6 py-3 mb-6 bg-gray-800 rounded-full shadow-lg">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-orange-400 to-red-500">
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
            <span className="font-medium text-gray-300">About Us</span>
          </div>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-6xl">
            INSIDE{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              WIZSPEED
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-400">
            Engaging stories resonate with your audience, building loyalty. Let
            your brand's purpose shine through compelling narratives.
          </p>
        </div>

        <div ref={containerRef} className="relative h-[400vh]">
          <div className="flex items-center ">
            <div className="relative w-full max-w-6xl mx-auto">
              {aboutUsData.map((data, i) => (
                <div
                  key={i}
                  className={` sticky top-0 h-screen transition-all duration-700 ease-out `}
                  style={{
                    transform: `
          scale(${activeCard === i ? 1 : 0.95}) `,
                  }}
                >
                  <AboutUsCard data={data} index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
