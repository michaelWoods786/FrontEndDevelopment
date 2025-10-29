// Simple example using TypeScript to fetch data and update UI
async function getWeather(): Promise<void> {
  const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&current=temperature_2m,relative_humidity_2m,wind_speed_10m');
  const data = await res.json();

  const current = data.current;
  (document.getElementById('tempValue') as HTMLElement).textContent = `${current.temperature_2m} °C`;
  (document.getElementById('humidityValue') as HTMLElement).textContent = `${current.relative_humidity_2m} %`;
  (document.getElementById('windValue') as HTMLElement).textContent = `${current.wind_speed_10m} km/h`;
}

document.addEventListener('DOMContentLoaded', getWeather);

