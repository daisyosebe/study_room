import React, { useState, useEffect } from "react";

const CountdownTimer = ({ initialTime }) => {
const [timeLeft, setTimeLeft] = useState(initialTime);

useEffect(() => {
if (timeLeft <= 0) return;

const timer = setInterval(() => {
setTimeLeft((prev) => prev - 1);
}, 1000);

return () => clearInterval(timer); // Cleanup interval on unmount
}, [timeLeft]);

const formatTime = (seconds) => {
const mins = Math.floor(seconds / 60);
const secs = seconds % 60;
return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

return (
<div>
<h1>Countdown Timer</h1>
<h2>{formatTime(timeLeft)}</h2>
</div>
);
};

export default CountdownTimer;