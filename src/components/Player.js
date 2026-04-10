import React from "react";
import Card from "react-bootstrap/Card";
import PropTypes from "prop-types";

const Player = ({
    name,
    team,
    nationality,
    jerseyNumber,
    age,
    image
}) => {
    return (
        <Card style={{ width: "18rem", margin: "20px", textAlign: "center" }}>
            <Card.Img variant="top" src={image} style={{ height: "250px", objectFit: "cover" }} />
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Text>
                    <strong>Team:</strong> {team} <br />
                    <strong>Nationality:</strong> {nationality} <br />
                    <strong>Number:</strong> {jerseyNumber} <br />
                    <strong>Age:</strong> {age}
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

// Default Props
Player.defaultProps = {
    name: "Unknown",
    team: "Unknown",
    nationality: "Unknown",
    jerseyNumber: 0,
    age: 0,
    image: "https://via.placeholder.com/150"
};

// PropTypes
Player.propTypes = {
    name: PropTypes.string,
    team: PropTypes.string,
    nationality: PropTypes.string,
    jerseyNumber: PropTypes.number,
    age: PropTypes.number,
    image: PropTypes.string
};

export default Player;