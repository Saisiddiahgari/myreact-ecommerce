import { createContext, useContext, useState } from "react";

const HomeContext = createContext();

function Home() {
    return (
        <>
            <h1>Home</h1>
            <p>Hello, welcome to Home</p>
        </>
    );
}

function About() {
    return (
        <>
            <h1>About</h1>
            <p>This is About page</p>
        </>
    );
}

function Contact() {
    return (
        <>
            <h1>Contact</h1>
            <p>Email: sai@gmail.com</p>
            <p>Phone: 2233445566</p>
        </>
    );
}

function Careers() {
    const homeInfo = useContext(HomeContext);

    return (
        <>
            <h1>Careers</h1>
            <p>{homeInfo}</p>
        </>
    );
}

function Use3() {
    const [page, setPage] = useState("home");

    const homeInfo = "Hello, welcome to Home";

    const pages = {
        home: <Home />,
        about: <About />,
        contact: <Contact />,
        careers: <Careers />
    };

    return (
        <HomeContext.Provider value={homeInfo}>
            <div className="app">

                <nav className="navbar">
                    <h2>MERN</h2>

                    <button onClick={() => setPage("home")}>Home</button>
                    <button onClick={() => setPage("about")}>About</button>
                    <button onClick={() => setPage("contact")}>Contact</button>
                    <button onClick={() => setPage("careers")}>Careers</button>
                </nav>

                <main className="content">
                    {pages[page]}
                </main>

            </div>
        </HomeContext.Provider>
    );
}

export default Use3;



//import { useState } from "react";

function Counter() {n
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        +
      </button>

      <button onClick={() => setCount(count - 1)}>
        -
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
