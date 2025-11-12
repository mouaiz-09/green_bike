/*----------------mui--------------------*/
import Container from "@mui/material/Container" ;
import "./style.css";
/*----------------compontes--------------------*/
import NavBar from "./compontes/NavBar";
import Hero from "./compontes/Hero";
import About from "./compontes/About-us";
import Activity from "./compontes/Activitys";
import Countact from "./compontes/Counatect-us";
import Foter from "./compontes/Foter";
export default function app() {
  return (
    <Container fixed className="App">
       <Container fixed  className="CoverNavBar">

      <Container maxWidth="md" className="NavBarContainer">
        <NavBar />
      </Container>
       </Container>
      <Container maxWidth="lg" className="BodyContainer">
        <Hero id="dz" />
        <About/>
        <Activity/>
        <Countact/>
        <Foter/>
        

      </Container>
    </Container>
  );
}
