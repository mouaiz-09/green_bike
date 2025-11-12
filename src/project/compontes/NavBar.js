/*-------Mui-------------------*/
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";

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
        <a href="#dz">Home</a>
        <a href="/">About</a>
        <a href="/">activities</a>
        <a href="/">Contact</a>
        <Button variant="contained" color="success">
          menu 
        </Button>
      </div>
    </div>
  );
}
