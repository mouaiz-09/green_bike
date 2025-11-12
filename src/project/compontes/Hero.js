import { Button } from "@mui/material";
import logo from "../photo/logo.jpg";
export default function Hero() {
  return (
    <div className="Hero" id="dz">
      <div className="TitelLogo">
        <img alt="Logo" src={logo} className="LogoHero" />
      </div>
      <div className="TitelHero">
        <h1 className="HeroTitel">ليست قمامتي </h1>
        <h1 className="HeroTitel02"> لكنه وطني     </h1>
        <div className="BtnCoveer">
          <Button color="success" className="BtnCat" variant="contained"> تعرف على المزيد</Button>
        </div>
      </div>
    </div>
  );
}
