document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('agentSearch');
  const searchButton = document.getElementById('agentSearchBtn');
  const suggestionsBox = document.getElementById('agentSuggestions');
  const languageFilter = document.getElementById('languageFilter');
  const experienceFilter = document.getElementById('experienceFilter');
  const specialtyFilter = document.getElementById('specialtyFilter');
  const cards = Array.from(document.querySelectorAll('.agent-card'));
  const noResults = document.getElementById('noResults');
  const agentNames = cards.map(card => card.dataset.name || '').filter(Boolean);
  let activeSuggestionIndex = -1;

  function normalize(value) {
    return value.trim().toLowerCase();
  }

  function filterAgents() {
    const query = normalize(searchInput.value);
    const language = languageFilter.value;
    const experience = experienceFilter.value;
    const specialty = specialtyFilter.value;
    let visibleCount = 0;

    cards.forEach(card => {
      const name = normalize(card.dataset.name || '');
      const languages = (card.dataset.language || '').toLowerCase();
      const cardExperience = card.dataset.experience || '';
      const cardSpecialty = (card.dataset.specialty || '').toLowerCase();

      const matchesSearch = !query || name.includes(query);
      const matchesLanguage = !language || languages.includes(language.toLowerCase());
      const matchesExperience = !experience || cardExperience === experience;
      const matchesSpecialty = !specialty || cardSpecialty.includes(specialty.toLowerCase());

      const visible = matchesSearch && matchesLanguage && matchesExperience && matchesSpecialty;
      card.style.display = visible ? 'flex' : 'none';
      card.classList.toggle('card-visible', visible);
      if (visible) {
        visibleCount += 1;
      }
    });

    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  function updateSuggestions() {
    const query = normalize(searchInput.value);
    suggestionsBox.innerHTML = '';
    suggestionsBox.classList.remove('show');
    activeSuggestionIndex = -1;

    if (!query) {
      return;
    }

    const matches = agentNames.filter(name => normalize(name).includes(query));

    if (!matches.length) {
      return;
    }

    matches.forEach(name => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'agent-suggestion';
      item.textContent = name;
      item.addEventListener('click', () => {
        searchInput.value = name;
        suggestionsBox.classList.remove('show');
        filterAgents();
      });
      suggestionsBox.appendChild(item);
    });

    suggestionsBox.classList.add('show');
  }

  function moveSuggestion(step) {
    const items = Array.from(suggestionsBox.querySelectorAll('.agent-suggestion'));
    if (!items.length) {
      return;
    }
    activeSuggestionIndex = (activeSuggestionIndex + step + items.length) % items.length;
    items.forEach((item, index) => item.classList.toggle('active', index === activeSuggestionIndex));
  }

  searchInput.addEventListener('input', () => {
    updateSuggestions();
    filterAgents();
  });

  searchInput.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveSuggestion(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveSuggestion(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const activeItem = suggestionsBox.querySelector('.agent-suggestion.active');
      if (activeItem) {
        searchInput.value = activeItem.textContent;
        suggestionsBox.classList.remove('show');
      }
      filterAgents();
      searchInput.blur();
    } else if (event.key === 'Escape') {
      suggestionsBox.classList.remove('show');
    }
  });

  searchButton?.addEventListener('click', () => {
    updateSuggestions();
    filterAgents();
    searchInput.focus();
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.agent-search-shell')) {
      suggestionsBox.classList.remove('show');
    }
  });

  [languageFilter, experienceFilter, specialtyFilter].forEach(input => {
    input.addEventListener('input', filterAgents);
    input.addEventListener('change', filterAgents);
  });

  filterAgents();
});
