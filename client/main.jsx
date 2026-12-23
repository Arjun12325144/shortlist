import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Plus,
  Columns3,
  List,
  Search,
  SlidersHorizontal,
  BriefcaseBusiness,
  ChartNoAxesColumn,
  Layers,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import { api } from "./api";
import { stages, modes, types } from "../options";
import Editor from "./Editor";
import Card from "./Card";

function App() {
  const [jobs, setJobs] = useState([]);
  const [editing, edit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, search] = useState("");
  const [filter, setFilter] = useState("");
  const [list, setList] = useState(false);
  const [insights, showInsights] = useState(false);
  async function load() {
    setLoading(true);
    setError("");
    try {
      setJobs(await api());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function save(method, id, data) {
    const saved = await api(method, id, data);
    setJobs((current) => {
      const others = current.filter((job) => job._id !== id);
      return saved ? [saved, ...others] : others;
    });
    search("");
    setFilter("");
  }
  async function drop(event, stage) {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    if (!jobs.some((job) => job._id === id && job.stage !== stage)) return;
    try {
      await save("PATCH", id, { stage });
    } catch (err) {
      setError(err.message);
    }
  }
  const matches = jobs.filter(
    (j) =>
      [j.company, j.role, j.location]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (!filter || [j.mode, j.type, j.stage].includes(filter)),
  );
  const interviews = jobs.filter((j) => j.stage === "Interview").length;
  const offers = jobs.filter((j) => j.stage === "Offer").length;
  return (
    <>
      <header>
        <nav>
          <div className="brand">
            <Layers />
            Shortlist
          </div>
          <button aria-pressed={!insights} onClick={() => showInsights(false)}>
            <BriefcaseBusiness />
            Applications
          </button>
          <button aria-pressed={insights} onClick={() => showInsights(true)}>
            <ChartNoAxesColumn />
            Insights
          </button>
          <button
            className="primary"
            disabled={loading}
            onClick={() => edit({ stage: "Saved" })}
          >
            <Plus />
            Add application
          </button>
          <span className="avatar">AC</span>
        </nav>
      </header>
      <main>
        <div className="hero">
          <h1>{insights ? "Insights" : "My applications"}</h1>
          <div>
            {jobs.length} total <b>·</b> {interviews} interview
            {interviews === 1 ? "" : "s"} <b>·</b> {offers} offer
            {offers === 1 ? "" : "s"}
          </div>
        </div>
        {error && (
          <p role="alert">
            {error} <button onClick={load}>Retry</button>
          </p>
        )}
        {loading ? (
          <p>Loading applications…</p>
        ) : insights ? (
          <section className="stats">
            <h2>Applications by stage</h2>
            {stages.map((stage) => {
              const count = jobs.filter((j) => j.stage === stage).length;
              return (
                <div key={stage} className={stage}>
                  {stage}
                  <progress max={jobs.length || 1} value={count} />
                  {count}
                </div>
              );
            })}
          </section>
        ) : (
          <>
            <div className="toolbar">
              <div className="switch">
                <button aria-pressed={!list} onClick={() => setList(false)}>
                  <Columns3 />
                  Board
                </button>
                <button aria-pressed={list} onClick={() => setList(true)}>
                  <List />
                  List
                </button>
              </div>
              <label className="search">
                <Search />
                <input
                  type="search"
                  placeholder="Search applications..."
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <label className="filter">
                <SlidersHorizontal />
                <select
                  aria-label="Filters"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="">Filters</option>
                  {[...stages, ...types, ...modes].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
            </div>
            {!matches.length && (query || filter) ? (
              <p>
                No matches.{" "}
                <button
                  onClick={() => {
                    search("");
                    setFilter("");
                  }}
                >
                  Clear filters
                </button>
              </p>
            ) : list ? (
              <div className="list">
                {!matches.length && (
                  <p>Add your first application to get started.</p>
                )}
                {matches.map((job) => (
                  <Card key={job._id} job={job} edit={edit} list />
                ))}
              </div>
            ) : (
              <div className="board">
                {stages.map((stage) => {
                  const group = matches.filter((job) => job.stage === stage);
                  return (
                    <section
                      className={stage}
                      key={stage}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => drop(e, stage)}
                    >
                      <div className="row">
                        <h2>
                          <i />
                          {stage}
                          <small>{group.length}</small>
                        </h2>
                        <button
                          aria-label={"Add to " + stage}
                          onClick={() => edit({ stage })}
                        >
                          <Plus />
                        </button>
                      </div>
                      {group.map((job) => (
                        <Card key={job._id} job={job} edit={edit} />
                      ))}
                      {!group.length && (
                        <button
                          className="empty"
                          onClick={() => edit({ stage })}
                        >
                          + Add application
                        </button>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
      {editing && <Editor job={editing} close={() => edit(null)} save={save} />}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
