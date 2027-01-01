// The join form accepts a bare domain. The feed always stores a full HTTPS URL.
export function homepage(value) {
  const host = value.trim().toLowerCase().replace(/^https:\/\//, "").replace(/\/$/, "");
  const domain = /^(?:\b[a-z0-9-]{1,63}\b\.)+[a-z][a-z0-9-]{0,62}\b$/;
  return host.length <= 253 && domain.test(host) ? `https://${host}/` : null;
}
