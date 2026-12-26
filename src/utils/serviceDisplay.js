/**
 * Appends the flagship Certified Medical Coding Staffing & Consulting service
 * dynamically from content.home.staffing (unless hidden in /admin) so it appears
 * consistently inside the 3D Donut and Hero 3D Orbit even when Firestore holds
 * an older 6-item services document.
 */
export function getAllDisplayServices(content) {
  const base = Array.isArray(content?.services?.items) ? content.services.items : [];
  const staffing = content?.home?.staffing || {};
  if (staffing.visible === false) return base;

  const alreadyIncluded = base.some((s) => s.slug === 'medical-coding-staffing');
  if (alreadyIncluded) return base;

  return [
    ...base,
    {
      id: 'medical-coding-staffing',
      slug: 'medical-coding-staffing',
      path: '/services/medical-coding-staffing',
      icon: 'BadgeCheck',
      shortTitle: 'Coding Staffing',
      title: staffing.eyebrow || 'Certified Medical Coding Staffing & Consulting Services',
      cardDescription:
        staffing.heading ||
        'Simplify Your Revenue Cycle Hiring with Qualified Coding Professionals.',
    },
  ];
}
