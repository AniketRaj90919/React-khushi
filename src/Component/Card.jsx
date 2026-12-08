import "../CSS/Card.css";
import { useState, useEffect } from "react";

function Card(){
const [index, setIndex] = useState(0);

const cards = [
{
title: "Complete Auth Flow1",
text: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
},
{
title: "Complete Auth Flow2",
text: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
},
{
title: "Complete Auth Flow3",
text: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.",
}
];
useEffect(() => {
const timer = setInterval(() => {
setIndex((prev) => (prev + 1) % cards.length);
}, 3000);

return () => clearInterval(timer);

}, [cards.length]);

const prevCard = () => {
setIndex((prev) => (prev - 1 + cards.length) % cards.length);
};

const nextCard = () => {
setIndex((prev) => (prev + 1) % cards.length);
};
   return(
     <div className="slider-card">

        <button className="arrow" onClick={prevCard}>&lt;</button>

        <div className="slider-content">
          <h2>{cards[index].title}</h2>

          <p>
            {/* Beautiful dark/light mode with smooth transitions,
            persisted across all pages and sessions. */}
            {cards[index].text}
          </p>
        </div>

        <button className="arrow"onClick={nextCard}>&gt;</button>
        <div className="dots">
         {cards.map((card, i) => (
          <span 
           key={i}
           className={index === i ? "active" : ""}
        onClick={() => setIndex(i)}
        ></span>
         ))}
          {/* // <span ></span>
          // <span ></span> */}

        </div>

      </div>
   );
   

}
export default Card;
