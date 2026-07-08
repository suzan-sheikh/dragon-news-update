import swimmingImage from "../../assets/swimming.png";
import classImage from "../../assets/class.png";
import playgroundImage from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-3">
      <h2 className="font-bold mb-5">Q-Zone</h2>
      <div className="space-y-5">
        <img src={swimmingImage} alt="Img" />
        <img src={classImage} alt="Img" />
        <img src={playgroundImage} alt="Img" />
      </div>
    </div>
  );
};

export default QZone;
