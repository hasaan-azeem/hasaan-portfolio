export const isCaptureMode = () =>
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("capture") === "1";
