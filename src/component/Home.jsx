import React from "react";
import { cardData } from "../data";
import CardTemp from "./CardTemp";
 

export default function Home() {
  return (
    <section id="home">
      <div className="container">
        <div className="home-header">
          <span>Join Us</span>
          <h1>Best Learning Opportunities</h1>
          <p>We know how large objects will act, but things on a small scale just do not act that way.</p>
          <a href="/" className="btn btn-red">Get Qoute Now</a>
          <a href="/" className="btn btn-transparent">Learn More</a>
        </div>
        <div className="card-container">
          {cardData.map((card) => {
            const { id, img, title, description, color, bgColor } = card
            return <CardTemp key={id} title={title} description={description} color={color} bgColor={bgColor} img={img } />
          })}
        </div>
      </div>
    </section>
  );
}
