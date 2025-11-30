import React, { useState, useEffect } from "react";
import ElectricBorder from "./ElectricBorder";
import "./App.css";

function App() {
  const [show, setShow] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!show) return; // stop interval when hidden
    setSeconds(0); // reset when hidden
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [show]);

  return (
    <>
      <div className="btnnn">
        <button className="btnn" onClick={() => setShow(!show)}>
          {show ? "Hide content" : "Show content"}
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", paddingTop: 50 }}>
        <div className={show ? "fade-in" : "fade-out"}>
          {show && (
            <ElectricBorder
              color="#7df9ff"
              speed={1}
              chaos={0.9}
              thickness={6}
              style={{
                borderRadius: 16,
                padding: 20,
                width: 320,
                textAlign: "center",
                background: "rgba(0,0,0,0.3)",
                backdropFilter: "blur(6px)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10
                }}
              >
                <h2 style={{ fontSize: "24px", fontWeight: "700", margin: 0 }}>
                  Professional Designer
                </h2>

                <img
                  src="/myphoto.png"
                  alt="me"
                  style={{
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "4px solid #7df9ff"
                  }}
                />

                <h3 style={{ margin: 0, fontSize: "20px" }}>Wassim Ben Ahmed</h3>

                <p style={{ margin: 0, opacity: 0.85 }}>Age: 28</p>



                <p style={{ marginTop: 6, opacity: 0.8 }}>
                  Passionate about UI/UX, animations, and building clean modern
                  interfaces.
                </p>

                <p style={{ margin: 0, opacity: 0.85 }}>
                  Time visible : {seconds} s
                </p>
              </div>
            </ElectricBorder>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
