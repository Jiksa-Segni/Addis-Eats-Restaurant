export function StatusPill({ status }) {
  return <span className={`status-pill is-${status}`}>{status}</span>;
}
