import { Divider } from "@mui/material";
export default function Foter(params) {
  return (
    <div className="FoterCovere">
      <Divider
        style={{
          width: "100%",
          color: "#06580a",
        }}
      >
        2025
      </Divider>
      <div className="Foter">
        <div className="FoterTitel">
          <h1>Green-Bike</h1>
        </div>

        <div className="Dev">
          <h5>
            <a href="https://linktr.ee/ABDELMOUAIZ">by: Abd Elmouaiz</a>
          </h5>
        </div>
      </div>
    </div>
  );
}
