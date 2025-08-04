import TextAnimation from "./TextAnimation";

const AboutUsCard = ({ data }) => {
  return (
    <div className="abt-card">
      <h3>{data?.title}</h3>
      <TextAnimation textContent={data?.description} />
      <img src={data?.imgsrc} alt="" />
    </div>
  );
};

export default AboutUsCard;
