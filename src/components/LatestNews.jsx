import MarqueeModule from "react-fast-marquee";

const Marquee = MarqueeModule.default;

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="bg-secondary text-base-100 px-3 py-2">Latest</p>
      <Marquee pauseOnHover={true} speed={100}>
        <p className="font-bold">Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, in?</p>
        <p className="font-bold">Lorem ipsum dolor sit </p>
        <p className="font-bold">Lorem ipsum dolor sit </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
