import './App.css'

import "./components/Header.jsx";
import "./components/About.jsx";
import "./components/Skills.jsx";
import "./components/Projects.jsx";
import "./components/Contacts.jsx";
import "./components/Footer.jsx";

import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contacts from "./components/Contacts.jsx";
import Footer from "./components/Footer.jsx";


function App() {
  return (
    <div className="app">
      <Header />
      <main className="content">
        <About />
        <Skills />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App; 
