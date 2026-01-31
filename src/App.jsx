import React from "react";
import "./App.css";

function HeaderName({ firstName, lastName }) {
  return (
    <div className="center">
      <div className="center-inner-container">
        <div className="center-inner">{firstName}</div>
        <div className="center-inner">{lastName}</div>
      </div>
    </div>
  );
}

function FooterInfo({ subjectCode, section }) {
  return (
    <>
      <div className="bottom-box">{subjectCode}</div>
      <div className="bottom-box">{section}</div>
    </>
  );
}

function App() {
  return (
    <div className="container">
      <div className="section top">
        <div className="top-box"></div>
        <HeaderName firstName="Nhico" lastName="Ignacio" />
        <div className="top-box"></div>
      </div>

      <div className="section middle">
        <div className="mid-left"></div>
        <div className="mid-right"></div>
        <div className="mid-right"></div>
      </div>

      <div className="section bottom">
        <div className="bottom-box purple"></div>
        <FooterInfo subjectCode="C-PEITEL3" section="IT3B" />
        <div className="bottom-box purple"></div>
      </div>
    </div>
  );
}

export default App;