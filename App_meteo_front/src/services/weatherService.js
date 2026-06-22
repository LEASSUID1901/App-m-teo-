const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

export async function fetchWeather(city) {
  const response = await fetch(
    `${BASE_URL}/${city}?unitGroup=metric&key=${API_KEY}&contentType=json`
  );

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération des données météo");
  }

  const data = await response.json();
  return data;
}