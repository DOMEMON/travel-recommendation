document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const btnSearch = document.getElementById('btnSearch');
  const btnClear = document.getElementById('btnClear');
  const resultsContainer = document.getElementById('resultsContainer');

  let travelData = null;

  // Fetch the data from the API JSON file
  fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
      travelData = data;
    })
    .catch(error => console.error('Error fetching data:', error));

  // Search logic
  btnSearch.addEventListener('click', () => {
    if (!travelData) return;
    
    const query = searchInput.value.toLowerCase().trim();
    resultsContainer.innerHTML = ''; // Clear previous results
    
    if (query === '') {
      return;
    }

    let results = [];

    // Keyword matching logic based on requirements
    if (query.includes('beach')) {
      results = travelData.beaches;
    } else if (query.includes('temple')) {
      results = travelData.temples;
    } else if (query.includes('country') || query.includes('countries')) {
      // Pick first two countries as per requirement "Recommendation based on country with two images"
      // or we can show cities from matched countries. Let's show cities of all countries for demo.
      travelData.countries.forEach(country => {
        results = results.concat(country.cities);
      });
    } else {
      // General search over countries
      const matchedCountry = travelData.countries.find(country => country.name.toLowerCase().includes(query));
      if (matchedCountry) {
        results = matchedCountry.cities;
      }
    }

    if (results.length > 0) {
      displayResults(results);
    } else {
      resultsContainer.innerHTML = '<p style="color: var(--text-light);">No results found. Try searching for "beach", "temple", or a country like "Japan" or "Australia".</p>';
    }
  });

  // Clear logic
  btnClear.addEventListener('click', () => {
    searchInput.value = '';
    resultsContainer.innerHTML = '';
  });

  function displayResults(items) {
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'result-card';
      
      card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}" class="result-img">
        <div class="result-info">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <button class="btn-visit">Visit</button>
        </div>
      `;
      
      resultsContainer.appendChild(card);
    });
  }
});
