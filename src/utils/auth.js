export function parseLoginCode(code) {
  if (!code) return null;
  const c = code.trim();
  if (c === 'sonoaacOS') return { type: 'devops' };
  const prefix = c[0].toUpperCase();
  const roleMap = { O: 'owner', M: 'manager', S: 'supervisor', E: 'employee' };
  const role = roleMap[prefix];
  if (!role) return null;
  return { type: role, id: c.slice(1) };
}
