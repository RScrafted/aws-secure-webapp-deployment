document.getElementById('weatherForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = document.getElementById('cityInput').value;
  const resultDiv = document.getElementById('result');

  resultDiv.innerHTML = 'Fetching weather...';

  try {
    const res = await fetch('/weather', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ city })
    });

    const data = await res.json();

    if (data.error) {
      resultDiv.innerHTML = `<p>Error: ${data.error}</p>`;
    } else {
      resultDiv.innerHTML = `
        <h2>${data.location}</h2>
        <p>${data.condition}</p>
        <p>🌡️ ${data.temperature}°C</p>
        <img src="https:${data.icon}" alt="weather icon"/>
      `;
    }
  } catch (err) {
    resultDiv.innerHTML = `<p>Failed to get weather data.</p>`;
  }
});