import { useCallback, useEffect, useState } from "react";
import api from "./api/axios";
import ApplicationCard from "./components/ApplicationCard";
import ApplicationForm from "./components/ApplicationForm";
import StatsBar from "./components/StatsBar";
import "./App.css";

const STATUSES = ["Applied", "OA", "Interview", "Offer", "Rejected"];

function getErrorMessage(error) {
  return error.response?.data?.message || "We couldn't reach the applications service. Please try again.";
}

function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeApplication, setActiveApplication] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/applications", {
        params: {
          ...(status ? { status } : {}),
          ...(search.trim() ? { search: search.trim() } : {}),
        },
      });
      setApplications(data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    const timer = window.setTimeout(fetchApplications, 250);
    return () => window.clearTimeout(timer);
  }, [fetchApplications]);

  const openCreateForm = () => {
    setActiveApplication(null);
    setFormOpen(true);
  };

  const openEditForm = (application) => {
    setActiveApplication(application);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setActiveApplication(null);
  };

  const handleSaved = async () => {
    closeForm();
    await fetchApplications();
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await api.delete(`/applications/${id}`);
      await fetchApplications();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a aria-label="Placement Prep home" className="brand" href="/">
          <span className="brand-mark">p.</span>
          <span>pathway<span className="brand-period">.</span></span>
        </a>
        <span className="topbar-note"><span className="live-dot" /> YOUR CAREER, IN FOCUS</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">THE JOB SEARCH, ORGANIZED</p>
          <h1>Make your next move <span>count.</span></h1>
          <p className="hero-copy">
            Keep every opportunity, interview, and prep topic in one clear view.
          </p>
        </div>
        <button className="button button-primary add-button" onClick={openCreateForm} type="button">
          <span aria-hidden="true">＋</span> Add application
        </button>
      </section>

      <StatsBar applications={applications} />

      <section className="workspace">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR PIPELINE</p>
            <h2>Applications <span className="result-count">{applications.length}</span></h2>
          </div>
          <div className="filters">
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                aria-label="Search company, role, or DSA topics"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search applications..."
                type="search"
                value={search}
              />
              {search && (
                <button aria-label="Clear search" onClick={() => setSearch("")} type="button">×</button>
              )}
            </label>
            <label className="select-field">
              <span className="sr-only">Filter by status</span>
              <select onChange={(event) => setStatus(event.target.value)} value={status}>
                <option value="">All statuses</option>
                {STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>
        </div>

        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button className="button button-secondary" onClick={fetchApplications} type="button">
              Try again
            </button>
          </div>
        )}

        {loading ? (
          <div aria-live="polite" className="loading-state">
            <span className="spinner" />
            <p>Gathering your opportunities...</p>
          </div>
        ) : applications.length ? (
          <div className="application-grid">
            {applications.map((application) => (
              <ApplicationCard
                application={application}
                key={application._id}
                onDelete={handleDelete}
                onEdit={openEditForm}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true" className="empty-icon">↗</span>
            <h3>{search || status ? "No matching applications" : "Your next opportunity starts here"}</h3>
            <p>
              {search || status
                ? "Try another search or clear the status filter."
                : "Add your first application and keep your job search moving forward."}
            </p>
            {!search && !status && (
              <button className="button button-primary" onClick={openCreateForm} type="button">
                Add your first application
              </button>
            )}
          </div>
        )}
      </section>

      <footer className="footer">
        <span>pathway<span className="brand-period">.</span></span>
        <span>Small steps. Big futures.</span>
      </footer>

      {formOpen && (
        <ApplicationForm
          application={activeApplication}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      )}
    </main>
  );
}

export default App;
