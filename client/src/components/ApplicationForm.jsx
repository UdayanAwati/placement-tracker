import { useState } from "react";
import api from "../api/axios";

const STATUSES = ["Applied", "OA", "Interview", "Offer", "Rejected"];

function getErrorMessage(error) {
  const data = error.response?.data;
  if (data?.errors?.length) {
    return data.errors.map(({ field, message }) => `${field}: ${message}`).join(" ");
  }
  return data?.message || "Unable to save this application. Please try again.";
}

function ApplicationForm({ application, onClose, onSaved }) {
  const [form, setForm] = useState({
    company: application?.company || "",
    role: application?.role || "",
    status: application?.status || "Applied",
    deadline: application?.deadline ? application.deadline.slice(0, 10) : "",
    dsaTopics: application?.dsaTopics?.join(", ") || "",
    notes: application?.notes || "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      ...form,
      dsaTopics: form.dsaTopics
        .split(",")
        .map((topic) => topic.trim())
        .filter(Boolean),
      deadline: form.deadline || undefined,
    };

    try {
      if (application?._id) {
        await api.put(`/applications/${application._id}`, payload);
      } else {
        await api.post("/applications", payload);
      }
      onSaved();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        aria-labelledby="application-form-title"
        aria-modal="true"
        className="modal"
        role="dialog"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{application ? "UPDATE YOUR RECORD" : "NEW OPPORTUNITY"}</p>
            <h2 id="application-form-title">
              {application ? "Edit application" : "Add application"}
            </h2>
          </div>
          <button aria-label="Close form" className="icon-button" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <form className="application-form" onSubmit={handleSubmit}>
          <label>
            Company
            <input
              autoFocus
              maxLength={100}
              name="company"
              onChange={updateField}
              placeholder="e.g. Acme Inc."
              required
              value={form.company}
            />
          </label>
          <label>
            Role
            <input
              maxLength={100}
              name="role"
              onChange={updateField}
              placeholder="e.g. Software Engineer"
              required
              value={form.role}
            />
          </label>
          <div className="form-row">
            <label>
              Status
              <select name="status" onChange={updateField} value={form.status}>
                {STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label>
              Deadline
              <input name="deadline" onChange={updateField} type="date" value={form.deadline} />
            </label>
          </div>
          <label>
            DSA topics
            <input
              name="dsaTopics"
              onChange={updateField}
              placeholder="Arrays, Trees, Dynamic Programming"
              value={form.dsaTopics}
            />
            <span className="field-hint">Separate topics with commas</span>
          </label>
          <label>
            Notes
            <textarea
              maxLength={1000}
              name="notes"
              onChange={updateField}
              placeholder="Interview details, links, or reminders..."
              rows={4}
              value={form.notes}
            />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="modal-actions">
            <button className="button button-secondary" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="button button-primary" disabled={saving} type="submit">
              {saving ? "Saving..." : application ? "Save changes" : "Create application"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ApplicationForm;
