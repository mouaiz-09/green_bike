/*----------Mui------------ */
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActionArea from "@mui/material/CardActionArea";
/*----------Mui------------ */

/*----------Imges------------ */
import Plantingtrees from "../photo/Planting trees.avif";
import BikeTours from "../photo/BikeTores.jpg";
import clean from "../photo/cleanEnvairment.jpg";

export default function Activity(params) {
  return (
    <div className="ActivityCover">
      <div className="Activity" id="activites">
        <div className="ActivityText">
          <h1 className="AboutTitel">أنشطتنا</h1>
        </div>
        <div className="Activitys">
          <div className="ActivityCards">
            <ActionAreaCard
              img={BikeTours}
              Titel="جولات الدراجة"
              ph="رحلات بيئية داخل المدينة تهدف للتشجيع على ركوب الدراجة."
            />
            <ActionAreaCard
              img={clean}
              Titel=" حملات التنظيف"
              ph=" مبادرات جماعية لتنظيف الشواطئ والأحياء."
            />
            <ActionAreaCard
              img={Plantingtrees}
              Titel=" غرس الأشجار"
              ph=" نزرع الأمل، نزرع الحياة — مع كل شجرة نترك بصمة خضراء."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/*Card Compontes */
export function ActionAreaCard({ img, Titel, ph }) {
  return (
    <Card >
      <CardActionArea className="DZA">
        <CardMedia component="img" height="140" image={img} alt={Titel} />
        <CardContent className="DZ">
          <h1 className="CardTitel">{Titel}</h1>
          <p className="CardPh">{ph}</p>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
