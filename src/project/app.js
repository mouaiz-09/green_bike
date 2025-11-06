/*----------------mui--------------------*/
import Container from "@mui/material/Container";

/*----------------mui--------------------*/
import NavBar from "./compontes/NavBar";
import "./style.css";

export default function app() {
  return (
    <Container fixed className="App">
       <Container fixed  className="CoverNavBar">

      <Container maxWidth="md" className="NavBarContainer">
        <NavBar />
      </Container>
       </Container>
      <Container maxWidth="md" className="BodyContainer"></Container>
    </Container>
  );
}
