import { useEffect, useState } from "react";
import { CHERRY } from "./icons.jsx";

const DAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

export default function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return (
    <div className="clock">
      <img src={CHERRY} alt="" className="clock__cherry clock__cherry--left" />
      <div>
        <div className="clock__time">{hh}:{mm}</div>
        <div className="clock__date">{DAYS[now.getDay()]} {now.getDate()}/{now.getMonth() + 1}</div>
      </div>
      <img src={CHERRY} alt="" className="clock__cherry clock__cherry--right" />
    </div>
  );
}
