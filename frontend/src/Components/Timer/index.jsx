import { useEffect, useState } from "react";

import "./index.css";

function Timer({ duration, onTimeUp }) {

  const [timeLeft, setTimeLeft] =
    useState(duration * 60);

  useEffect(() => {

    if (timeLeft <= 0) {

      onTimeUp();

      return;

    }

    const timer = setInterval(() => {

      setTimeLeft((prev) => prev - 1);

    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft, onTimeUp]);

  const minutes =
    Math.floor(timeLeft / 60);

  const seconds =
    timeLeft % 60;

  return (

    <div className="timer">

      Time Left:
      {" "}
      {minutes}:
      {seconds < 10
        ? `0${seconds}`
        : seconds}

    </div>

  );

}

export default Timer;