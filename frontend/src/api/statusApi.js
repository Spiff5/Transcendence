export async function getApiStatus() {
  const endpoint = "/health";

  try {
    const res = await fetch(endpoint);

    return {
      status: res.ok ? "OK" : "ERROR",
      time: new Date().toISOString(),
      endpoint,
    };
  } catch (err) {

    return {
      status: "DOWN",
      time: new Date().toISOString(),
      endpoint,
    };
  }
}
