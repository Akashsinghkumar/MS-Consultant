export async function readServiceResponse(response) {
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Registration service is unavailable. Please contact MS Consultant or try again later.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Registration service returned an unexpected response. Please try again later.");
  }
  return data;
}
