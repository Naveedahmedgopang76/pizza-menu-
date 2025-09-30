import React from "react";
import ReactDom from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <div className="App">
      <div>
        <Avatar image="./public/Photos/download.jpeg" />
      </div>
      <div>
        <Intro />
      </div>
      <div>
        <SkillList />
      </div>
    </div>
  );
}

function SkillList(props) {
  return (
    <div className="skill-list">
      <Skills skill="HTML" emoji="🌐" color="red" />
      <Skills skill="CSS" emoji="🎨" color="blue" />
      <Skills skill="JavaScript" emoji="💻" color="yellow" />
      <Skills skill="React" emoji="⚛️" color="cyan" />
      <Skills skill="Node" emoji="🟢" color="green" />
    </div>
  );
}

function Skills(props) {
  const skillStyle = {
    backgroundColor: props.color,
  };
  return (
    <div className="skills" style={skillStyle}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}

function Avatar() {
  return (
    <div className="Avatar">
      <img className="avatar" src="download.jpeg" alt="Naveed-cv details" />
    </div>
  );
}

function Intro() {
  return (
    <div className="intro">
      <h1>Naveed Ahmed</h1>
      <p>
        I am a passionate Full-Stack Web Developer currently working on an
        exciting business startup. I enjoy coding, playing football, and
        challenging myself with chess.
      </p>
    </div>
  );
}

const root = ReactDom.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
