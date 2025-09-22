// 1️⃣ PSI (Haze) from data.gov.sg
export async function fetchPSI() {
  try {
    const res = await fetch("https://api.data.gov.sg/v1/environment/psi");
    const json = await res.json();
    const latest = json.items[0].readings.psi_twenty_four_hourly;
    return latest;
  } catch (err) {
    console.error("Error fetching PSI:", err);
    return null;
  }
}

// 2️⃣ Weather (2-hour Forecast) from data.gov.sg
export async function fetchWeatherWarnings() {
  try {
    const res = await fetch("https://api.data.gov.sg/v1/environment/2-hour-weather-forecast");
    const json = await res.json();
    return json.items[0].forecasts; // Array of regions
  } catch (err) {
    console.error("Error fetching weather warnings:", err);
    return [];
  }
}

// 3️⃣ Earthquakes from USGS (bounding box around Southeast Asia)
export async function fetchEarthquakes() {
  try {
    const url =
      "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=2025-09-01&endtime=2025-09-10&minmagnitude=4&maxlatitude=20&minlatitude=-10&maxlongitude=130&minlongitude=90";

    const res = await fetch(url);
    const json = await res.json();

    return json.features.map((q) => ({
      place: q.properties.place,
      mag: q.properties.mag,
      time: new Date(q.properties.time).toLocaleString(),
    }));
  } catch (err) {
    console.error("Error fetching earthquakes:", err);
    return [];
  }
}
