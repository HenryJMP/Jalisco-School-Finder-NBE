 function loadFilters() {
    const municipalitySelect = document.getElementById('municipality');
    const educationLevelSelect = document.getElementById('education-level');

    if (!municipalitySelect || !educationLevelSelect) {
        return;
    }

    for (const cityName of municipios.data) {
        const option = document.createElement('option');
        option.value = cityName;
        option.textContent = cityName;
        municipalitySelect.appendChild(option);
    }

    for (const levelName of niveles.data) {
        const option = document.createElement('option');
        option.value = levelName;
        option.textContent = levelName;
        educationLevelSelect.appendChild(option);
    }
}

function search() {
    const schoolNameInput = document.getElementById('school-name');
    const municipalitySelect = document.getElementById('municipality');
    const educationLevelSelect = document.getElementById('education-level');
    const resultsContainer = document.getElementById('results-container');

    if (!schoolNameInput || !municipalitySelect || !educationLevelSelect || !resultsContainer) {
        return;
    }

    const searchText = schoolNameInput.value.toLowerCase().trim();
    const selectedMunicipality = municipalitySelect.value;
    const selectedLevel = educationLevelSelect.value;

    const filteredSchools = escuelas.data.filter((school) => {
        const matchesName = school.nombre.toLowerCase().includes(searchText);
        const matchesMunicipality = selectedMunicipality === '' || school.municipio === selectedMunicipality;
        const matchesLevel = selectedLevel === '' || school.nivel === selectedLevel;

        return matchesName && matchesMunicipality && matchesLevel;
    });

    resultsContainer.innerHTML = '';

    for (const school of filteredSchools) {
        // Updated to match the design in the screenshot
        resultsContainer.innerHTML += `
            <article class="school-card">
                <h3>${school.nombre}</h3>
                <p><strong>Clave:</strong> ${school.clave}</p>
                <p><strong>Location:</strong> ${school.municipio}, ${school.abrev}</p>
                <span class="badge">${school.control}</span>
            </article>
        `;
    }
}

const searchButton = document.getElementById('search-button');
if (searchButton) {
    searchButton.addEventListener('click', search);
}

// Initialize filters and run an initial search to populate the grid
loadFilters();
search();