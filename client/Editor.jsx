import React, { useEffect, useRef, useState } from "react";
import { Trash2, X } from "lucide-react";
import { stages, modes, types } from "../options";

export default function Editor({ job, close, save }) {
  const dialog = useRef(null);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = Object.fromEntries(new FormData(event.currentTarget));
      await save(
        confirm ? "DELETE" : job._id ? "PATCH" : "POST",
        job._id,
        data,
      );
      close();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  function field(name, title) {
    return (
      <label>
        {title}
        <input
          required
          pattern=".*\S.*"
          maxLength={80}
          name={name}
          defaultValue={job[name]}
        />
      </label>
    );
  }
  function select(name, title, options) {
    return (
      <label>
        {title}
        <select name={name} defaultValue={job[name]}>
          {options.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) close();
      }}
      aria-labelledby="title"
    >
      <form onSubmit={submit}>
        <div className="row">
          <h2 id="title">
            {confirm
              ? "Delete application?"
              : job._id
                ? "Edit application"
                : "Add application"}
          </h2>
          <button
            disabled={busy}
            type="button"
            aria-label="Close"
            onClick={close}
          >
            <X />
          </button>
        </div>
        {confirm ? (
          <p>
            Remove {job.role} at {job.company}? This cannot be undone.
          </p>
        ) : (
          <>
            {field("company", "Company")}
            {field("role", "Job title")}
            <div className="pair">
              {field("location", "Location")}
              {select("mode", "Work mode", modes)}
            </div>
            <div className="pair">
              {select("type", "Job type", types)}
              {select("stage", "Stage", stages)}
            </div>
            <label>
              Notes (optional)
              <textarea
                rows="3"
                name="notes"
                maxLength={1500}
                defaultValue={job.notes}
              />
            </label>
          </>
        )}
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          {job._id && !confirm && (
            <button
              type="button"
              className="danger"
              disabled={busy}
              onClick={() => setConfirm(true)}
            >
              <Trash2 />
              Delete
            </button>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() => (confirm ? setConfirm(false) : close())}
          >
            Cancel
          </button>
          <button className="primary" disabled={busy}>
            {busy
              ? "Saving…"
              : confirm
                ? "Delete permanently"
                : job._id
                  ? "Save changes"
                  : "Add application"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
