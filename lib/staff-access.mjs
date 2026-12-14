// Fail closed until a trusted server-side identity provider is configured.
// Never pass client-supplied identity or roles into this boundary.
export function canAccessStaff(identity) {
  return identity?.verified === true &&
    typeof identity.subject === 'string' && identity.subject.trim().length > 0 &&
    identity.role === 'staff';
}
export async function resolveStaffIdentity() {
  // No identity provider configured. Do not trust cookies, headers or query params.
  return null;
}
