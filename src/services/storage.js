export const storage = {
  getAgenda: (email) => JSON.parse(localStorage.getItem(`agenda_${email}`) || "[]"),
  setAgenda: (email, events) => localStorage.setItem(`agenda_${email}`, JSON.stringify(events))
};
