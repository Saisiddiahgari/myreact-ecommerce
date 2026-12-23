import { createContext, useContext, useState } from "react";


const HomeContext = createContext();

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>hello welcome to home</p>
    </div>
  );
}


function About() {
  return (
    <div>
      <h1>About</h1>
      <p>this is about usecontext.</p>
    </div>
  );
}


function Contact() {
  return (
    <div>
      <h1>Contact</h1>
      <p>Email: sai@gmail.com</p>
      <p>Phone: 2233445566</p>
    </div>
  );
}


function Careers() {
  const homeInfo = useContext(HomeContext);
 return (
    <div>
        <h1>Home</h1>
      <p>{homeInfo}</p>
    </div>
  );
}

function Use2() {
  const [page, setPage] = useState("home");

  const homeInfo =
    "hello welcome to home ";

  return (
    <HomeContext.Provider value={homeInfo}>
      <div>
        <button onClick={() => setPage("home")}>
          Home
        </button>

        <button onClick={() => setPage("about")}>
          About
        </button>

        <button onClick={() => setPage("contact")}>
          Contact
        </button>

        <button onClick={() => setPage("careers")}>
          Careers
        </button>

        <hr />

        {page === "home" && <Home />}
        {page === "about" && <About />}
        {page === "contact" && <Contact />}
        {page === "careers" && <Careers />}
      </div>
    </HomeContext.Provider>
  );
}

export default Use2;