/*-----------------imges---------------------- */
import Activity from "../photo/Activity.png";
import Citizenship from "../photo/Citizenship.png";
import Environment from "../photo/Environment.png";
import Volunteering from "../photo/Volunteering.png";
import Avatar from "@mui/material/Avatar";
import { Divider } from "@mui/material";

export default function About(params) {
  return (
    <div className="About-usCover">
      <div className="About-us"  id="about">
        <div className="aboutText">
          <h1 className="AboutTitel">شكون حنا??</h1>
          <p className="AboutPh">
            جمعية الدراجة الخضراء تجمع بين الرياضة والمواطنة والتطوع في خدمة
            البيئة حيث تشجع على ركوب الدراجات وتعزز الوعي البيئي وتحفز الجميع
            على تحمل مسؤولياتهم في الحفاظ على بيئتهم.
          </p>
        </div>
            <Divider  sx={{width: "100%" }}> قيمنا  </Divider>
        <div className="Alkiame">
          <div className="ALkaimAvaterCover">
            <Avatar
              className="ALKailAvatar"
              alt="Activity"
              src={Activity}
              sx={{ width: 70, height: 70 }}
            />
            <p>نشاطات</p>
          </div>
          <div className="ALkaimAvaterCover">
            <Avatar
              className="ALKailAvatar"
              alt="Citizenship"
              src={Citizenship}
              sx={{ width: 70, height: 70 }}
            />
            <p>مواطنة</p>
          </div>
          <div className="ALkaimAvaterCover">
            <Avatar
              className="ALKailAvatar"
              alt="Volunteering"
              src={Volunteering}
              sx={{ width: 70, height: 70 }}
            />
            <p>تطوع</p>
          </div>
          <div className="ALkaimAvaterCover">
            <Avatar
              className="ALKailAvatar"
              alt="Environment"
              src={Environment}
              sx={{ width: 70, height: 70 }}
            />
            <p>بيئة</p>
          </div>
        </div>
      </div>
    </div>
  );
}
