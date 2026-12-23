const rows = [
  ["Figma", "Product Designer", "Bengaluru", "Hybrid", "Saved", 0],
  ["Stripe", "Frontend Developer", "Pune", "Remote", "Applied", 0],
  ["Spotify", "Software Engineer", "Mumbai", "Hybrid", "Interview", 1],
  ["Notion", "Full Stack Developer", "Bengaluru", "Remote", "Offer", 2],
  ["Linear", "UI Engineer", "Delhi", "Remote", "Saved", 2],
  ["Vercel", "Developer Advocate", "Delhi", "Remote", "Applied", 3],
  ["Airbnb", "Backend Developer", "Gurugram", "On-site", "Interview", 4],
  ["Dropbox", "Frontend Intern", "Mumbai", "Hybrid", "Offer", 6],
  ["GitHub", "Software Intern", "Hyderabad", "Remote", "Saved", 7],
  ["Uber", "React Developer", "Hyderabad", "On-site", "Applied", 8],
  ["Slack", "Platform Engineer", "Pune", "Hybrid", "Interview", 9],
  ["Stripe", "Backend Intern", "Bengaluru", "Hybrid", "Applied", 11],
];
export function samples() {
  return rows.map(([company, role, location, mode, stage, days]) => ({
    company,
    role,
    location,
    mode,
    stage,
    type: role.includes("Intern") ? "Internship" : "Full-time",
    notes: "",
    updatedAt: new Date(Date.now() - days * 86400000),
  }));
}
