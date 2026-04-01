import { useEffect, useState } from "react";
import API from "../api/api";

export default function Tracks() {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    API.get("/tracks")
      .then((res) => {
        console.log(res.data);
        setTracks(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Tracks</h2>
      {tracks.map((t: any) => (
        <div key={t.id}>{t.title}</div>
      ))}
    </div>
  );
}