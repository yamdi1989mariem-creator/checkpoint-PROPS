
import Player from "./components/Player.jsx";
import Players from "./components/Players.js";
import { Row, Col } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';


const PlayerList = () => {
  return (
    <Row>
      {Players.map((player) => (
        <Col key={player.jerseyNumber} xs={12} sm={6} md={4} lg={3}>
          <Player {...player} />
        </Col>
      ))}
    </Row>
  );
};

export default PlayerList;
