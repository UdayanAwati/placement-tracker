const STATUS_ICONS = {
  Applied: "↗",
  OA: "⌘",
  Interview: "✳",
  Offer: "✦",
  Rejected: "↘",
};

function ApplicationCard({ application, onEdit, onDelete }) {
  const deadline = application.deadline
    ? new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(application.deadline))
    : null;

  const confirmDelete = () => {
    if (window.confirm(`Delete your ${application.role} application at ${application.company}?`)) {
      onDelete(application._id);
    }
  };

  return (
    <article className="application-card">
      <div className="card-topline">
        <span className={`status-badge status-${application.status.toLowerCase()}`}>
          <span aria-hidden="true">{STATUS_ICONS[application.status]}</span>
          {application.status}
        </span>
        <div className="card-actions">
          <button
            aria-label={`Edit ${application.company}`}
            className="icon-button"
            onClick={() => onEdit(application)}
            type="button"
          >
            ✎
          </button>
          <button
            aria-label={`Delete ${application.company}`}
            className="icon-button icon-button-danger"
            onClick={confirmDelete}
            type="button"
          >
            ×
          </button>
        </div>
      </div>

      <div className="company-mark" aria-hidden="true">
        {application.company.trim().slice(0, 1).toUpperCase()}
      </div>
      <h3>{application.company}</h3>
      <p className="card-role">{application.role}</p>

      {deadline && (
        <p className="card-deadline">
          <span aria-hidden="true">◷</span> Deadline <strong>{deadline}</strong>
        </p>
      )}

      {application.dsaTopics?.length > 0 && (
        <div className="topic-list" aria-label="DSA topics">
          {application.dsaTopics.map((topic) => (
            <span className="topic-chip" key={topic}>{topic}</span>
          ))}
        </div>
      )}

      {application.notes && <p className="card-notes">{application.notes}</p>}
    </article>
  );
}

export default ApplicationCard;
