import { useState, useEffect } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("Timer started");

    let id = setInterval(() => {
      setSeconds((prevState) => prevState + 1);
    }, 1000);

    return () => {
      clearInterval(id);
      console.log("Timer stopped");
    };
  }, []);

  return (
    <>
      <p>Seconds : {seconds}</p>
    </>
  );
};

export default Timer;
