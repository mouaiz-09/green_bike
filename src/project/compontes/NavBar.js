/*-------Mui-------------------*/
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import { WhatsApp } from "@mui/icons-material";
/*-------Mui-------------------*/
import logo from "../photo/logo.jpg";
export default function NavBar(params) {
  return (
    <div className="NavBar">
      <div className="LogoCover">
        <Avatar
          className="Avatar"
          alt="Green-bike"
          src={logo}
          sx={{ width: 56, height: 56 }}
        />
      </div>
      <div className="Links">
        <a href="#Hero">Home</a>
        <a href="#about">About</a>
        <a href="#activites">activities</a>
        <a href="#us">Contact</a>
        <Button variant="contained" color="success">
          <WhatsApp />
        </Button>
      </div>
    </div>
  );
}
