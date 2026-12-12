import React from 'react';
import "./Card.css";

const Card = (props) => {
  return (
    <div className="Card" style={{overflow: "hidden"}}>
      <img src="https://media.gettyimages.com/id/2156228513/photo/green-door-tangier-morocco.jpg?s=612x612&w=gi&k=20&c=G6-BH2Q1Q-enHgMkxRydJ7eMYAgHI1f1_B12YcJwNWw=" alt="" width={275} height={100} style={{margin: "2px" ,border: "2px solid black"}}/>
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  )
};
export default Card;