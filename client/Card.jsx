import React from "react";
import { Ellipsis, MapPin, CalendarDays } from "lucide-react";
import {
  siNotion,
  siStripe,
  siAirbnb,
  siSpotify,
  siLinear,
  siVercel,
  siDropbox,
  siGithub,
  siSlack,
  siUber,
} from "simple-icons";
const logos = {
  notion: siNotion,
  stripe: siStripe,
  airbnb: siAirbnb,
  spotify: siSpotify,
  linear: siLinear,
  vercel: siVercel,
  dropbox: siDropbox,
  github: siGithub,
  slack: siSlack,
  uber: siUber,
};

function Logo({ company }) {
  const name = company.toLowerCase();
  const icon = logos[name];
  if (name === "figma")
    return (
      <span className="logo black">
        <svg viewBox="0 0 20 30">
          <path fill="#f24e1e" d="M10 0H5a5 5 0 0 0 0 10h5Z" />
          <path fill="#ff7262" d="M10 0h5a5 5 0 0 1 0 10h-5Z" />
          <path fill="#a259ff" d="M10 10H5a5 5 0 0 0 0 10h5Z" />
          <circle cx="15" cy="15" r="5" fill="#1abcfe" />
          <path fill="#0acf83" d="M10 20H5a5 5 0 1 0 5 5Z" />
        </svg>
      </span>
    );
  if (!icon) return <span className="logo">{company[0].toUpperCase()}</span>;
  const light = ["notion", "spotify"].includes(name);
  return (
    <span
      className="logo"
      style={{ background: light ? "white" : "#" + icon.hex }}
    >
      <svg viewBox="0 0 24 24" fill={light ? "#" + icon.hex : "white"}>
        <path d={icon.path} />
      </svg>
    </span>
  );
}
export default function Card({ job, edit, list }) {
  return (
    <button
      className="card"
      onClick={() => edit(job)}
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", job._id)}
    >
      <span className="company">
        <Logo company={job.company} />
        {job.company}
      </span>
      <Ellipsis className="more" />
      <strong>{job.role}</strong>
      <span className="location">
        <MapPin />
        {job.location} · {job.mode}
      </span>
      {list && <span>{job.stage}</span>}
      <span className="meta">
        <span>{job.type}</span>
        <time title="Last updated">
          <CalendarDays />
          {new Date(job.updatedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </time>
      </span>
    </button>
  );
}
