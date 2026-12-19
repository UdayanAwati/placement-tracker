const STATUSES = ["Applied", "OA", "Interview", "Offer", "Rejected"];

function StatsBar({ applications }) {
  const counts = applications.reduce((result, application) => {
    result[application.status] = (result[application.status] || 0) + 1;
    return result;
  }, {});

  const stats = [
    { label: "Total applications", value: applications.length, tone: "total" },
    ...STATUSES.map((status) => ({
      label: status,
      value: counts[status] || 0,
      tone: status.toLowerCase(),
    })),
  ];

  return (
    <section aria-label="Application statistics" className="stats-grid">
      {stats.map((stat) => (
        <article className={`stat-card stat-${stat.tone}`} key={stat.label}>
          <span className="stat-label">{stat.label}</span>
          <strong className="stat-value">{stat.value}</strong>
        </article>
      ))}
    </section>
  );
}

export default StatsBar;
