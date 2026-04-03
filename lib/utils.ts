export const formatYear = (value: string) => {
  if (!value) return "";
  const year = Number(value);
  return Number.isNaN(year) ? "" : String(year);
};

export const cleanSearchParams = (params: URLSearchParams) => {
  const cleaned = new URLSearchParams();
  for (const [key, value] of params.entries()) {
    if (value && value.trim() !== "") {
      cleaned.set(key, value);
    }
  }
  return cleaned;
};
