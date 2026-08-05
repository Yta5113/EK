export const toISODate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getTodayISODate = () => toISODate(new Date());

export const parseISODate = (isoString) => {
  const [year, month, day] = isoString.split("-").map(Number);

  return new Date(year, month - 1, day);
};

export const getMonthString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
};

export const getCurrentMonthString = () => getMonthString(new Date());

export const addDaysISODate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);

  return toISODate(date);
};
