import HomeHeader from "../components/Home/HomeHeader";
import TrustedBy from "../components/Generic/TrustedBy";
import AboutUs from "../components/Generic/AboutUs";
import Projects from "../components/Generic/Projects";
import Testomonials from "../components/Generic/Testomonials";
import LetsTalk from "../components/Generic/LetsTalk";
import FAQs from "../components/Generic/FAQs";
import Footer from "../components/Generic/Footer";
import Navbar from "../components/Generic/Navbar";

const Home = () => {
  const projectsData = [
    {
      id: 1,
      category: "Landing Page UI",
      title: "Model Agency",
      description:
        "Creating An Impactful Digital Gallery Of Passion And Expertise",
      image: "/images/project-1.webp",
    },
    {
      id: 2,
      category: "Website",
      title: "Mindfulness",
      description: "Harmonising Mind, Body, And Design",
      image: "/images/project-2.webp",
    },
    {
      id: 3,
      category: "Posts",
      title: "Mindfulness",
      description: "Harmonising Mind, Body, And Design",
      image: "/images/project-3.webp",
    },
    {
      id: 4,
      category: "Brand Identity",
      title: "Mindfulness",
      description: "Harmonising Mind, Body, And Design",
      image: "/images/project-4.webp",
    },
    {
      id: 3,
      category: "Posts",
      title: "Mindfulness",
      description: "Harmonising Mind, Body, And Design",
      image: "/images/project-3.webp",
    },
    {
      id: 4,
      category: "Brand Identity",
      title: "Mindfulness",
      description: "Harmonising Mind, Body, And Design",
      image: "/images/project-4.webp",
    },
  ];
  return (
    <>
      <div className="home-page">
        <Navbar />
        <div className="container mt-8 lg:mt-16 md:mt-12">
          <HomeHeader />
        </div>
        <img src="/images/headerShadow.svg" alt="" className="" />
        <img src="/images/headerRectangleMd.svg" alt="" className="" />
        <img src="/images/headerRectangleSm.svg" alt="" className="" />
      </div>
      <TrustedBy />
      <AboutUs />
      <Projects data={projectsData} />
      <Testomonials />
      <LetsTalk />
      <FAQs />
      <Footer />
    </>
  );
};

export default Home;
