import { format } from "date-fns";
import logo from "../assets/logo.png";


const Header = () => {
  return (
    <div className="flex justify-center items-center flex-col gap-3">
      <img src={logo} alt="main logo" />
      <p className="text-accent">Journalism Without Fear or Favour</p>
      <p className="text-semibold text-accent"> <span className="font-medium">{format(new Date(), ("EEEE , "))}</span>{format(new Date(), ("MMMM MM, yyyy"))}</p>
    </div>
  );
};

export default Header;
