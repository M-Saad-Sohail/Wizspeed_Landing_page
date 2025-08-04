import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion, useScroll, useTransform } from "framer-motion";

const Projects = ({
  headData = {
    title: "Our Portfolio",
    heading: "WHAT WE DO BEST",
    description:
      "We don't sell our digital marketing and web design services in a hit-or-miss manner. Instead, we cater to your problems through our targeted services, including:",
  },
  data,
}) => {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  return (
    <section className="projects-section">
      <div className="overflow-hidden project-inner">
        <div className="px-4 ">
          <div className="projects-header">
            <div>
              <div className="projects-badge">
                <img
                  src="/images/flower-orange.svg"
                  alt=""
                  className="flwr-orange"
                />
                <span>{headData?.title}</span>
              </div>
              <h2>{headData?.heading}</h2>
              <p className="max-w-[690px]">{headData?.description}</p>
            </div>
            <div className="flex flex-col items-end">
              <button className="view-all-btn w-fit">View All Projects</button>
            </div>
          </div>
        </div>
      </div>
      <div ref={scrollRef} className="relative lg:h-[300vh] px-4">
        <motion.div
          style={{ x }}
          className="sticky top-0 flex items-center h-screen gap-5 max-lg:hidden"
        >
          {data?.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </motion.div>
        <div className="flex flex-wrap items-center justify-center gap-5 lg:hidden">
          {data?.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
