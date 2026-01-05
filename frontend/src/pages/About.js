import React, { useContext } from "react";
import { MessageContext } from "../App";

function About() {
  const msg = useContext(MessageContext);
  return (
    <div className="about-section">
      <h1>About MediStock</h1>
      <p>{msg}</p>
    </div>
  );
}
export default About;