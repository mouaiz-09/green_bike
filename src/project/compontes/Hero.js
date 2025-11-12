import { Button } from "@mui/material";
import logo from "../photo/logo.jpg";
export default function Hero() {
  return (
    <div className="Hero" id="Hero">
      <div className="TitelLogo">
        <img alt="Logo" src={logo} className="LogoHero" />
      </div>
      <div className="TitelHero">
        <h1 className="HeroTitel">ليست قمامتي </h1>
        <h1 className="HeroTitel02"> لكنه وطني </h1>
        <div className="BtnCoveer">
          <Button color="success" className="BtnCat" variant="contained">
            <a href="https://www.facebook.com/veloclubannaba/">
              تعرف على المزيد
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
