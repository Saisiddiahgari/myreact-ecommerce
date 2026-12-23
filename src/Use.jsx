import { createContext, useContext } from "react";

const HomeContext = createContext();

function Use() {
  const homeInfo = "Welcome to our company";

  return (
    <HomeContext.Provider value={homeInfo}>
      <Home />
      <About />
      <Contact />
      <Careers />
    </HomeContext.Provider>
  );
}

function Home() {
  return <h2>Wel come to Home Page</h2>;
}

function About() {
  return <h2> hello about</h2>;
}

function Contact() {
  return <h2>+91846782748</h2>;
}

function Careers() {
  const info = useContext(HomeContext);

  return (
    <>
      <h2>Careers Page</h2>
      <p>{info}</p>
    </>
  );
}

export default Use;