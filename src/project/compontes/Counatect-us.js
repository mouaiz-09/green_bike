/*---------------mui------------------ */
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MailIcon from "@mui/icons-material/Mail";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import Avatar from "@mui/material/Avatar";
import FacebookIcon from "../photo/FAcebook.png"
import InstgramIcon from "../photo/Instgram.png"
import whatsapIcon from "../photo/watshp.png"
import TikTok from "../photo/TikTok.png"
/*---------------mui------------------ */

export default function Countact(params) {
  return (
    <div className="CounatacCover">
      <div className="Counatct" id="us">
        <div className="Titel">
          <h1 className="AboutTitel">تواصل معنا</h1>
        </div>
        <div className="Counactes">
          <div className="CountactInformation">
            <ul>
              <li>
                <LocationOnIcon />
                <p>عنابة . الجزائر</p>
              </li>
              <li>
                <MailIcon />
                <p>contactgreenbike@gmail.com</p>
              </li>

              <li>
                <LocalPhoneIcon />
                <p>0000000000</p>
              </li>
            </ul>
          </div>
          <div className="Shmedai">
            <a href="https://www.facebook.com/veloclubannaba/">
              <Avatar
                className="Avatar"
                alt="Facebook"
                src={FacebookIcon}
                sx={{ width: 80, height: 80 }}
              />
            </a>
            <Avatar
              className="Avatar"
              alt="Instgram"
              src={InstgramIcon}
              sx={{ width: 80, height: 80 }}
            />{" "}
            <a href="https://www.tiktok.com/@green_bike">
              <Avatar
                className="Avatar"
                alt="TikTOk"
                src={TikTok}
                sx={{ width: 80, height: 80 }}
              />{" "}
            </a>
            <Avatar
              className="Avatar"
              alt="watsapp"
              src={whatsapIcon}
              sx={{ width: 80, height: 80 }}
            />{" "}
          </div>
        </div>
      </div>
    </div>
  );
}


