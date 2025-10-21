let allCharacters = [];

function traducirEstado(status) {
    const traducciones = { 'Alive': 'Vivo', 'Dead': 'Muerto', 'unknown': 'Desconocido' };
    return traducciones[status] || status;
}

function getCharacters(done){
    const requests = [1, 2, 3].map(page => 
        fetch(`https://rickandmortyapi.com/api/character?page=${page}`).then(r => r.json())
    );
    
    Promise.all(requests)
        .then(responses => {
            const allData = responses.flatMap(r => r.results);
            done({ results: allData });
        })
        .catch(error => {
            console.error('Error fetching characters:', error);
        });
}

function filterCharacters(status) {
    const main = document.querySelector('main');
    main.innerHTML = '';
    
    const filtered = status === 'all' ? allCharacters : allCharacters.filter(p => p.status.toLowerCase() === status);
    
    filtered.forEach(personaje => {
        const article = document.createRange().createContextualFragment(`
            <article>
            <div class="image-container">
                <img src="${personaje.image}" alt="Personaje">
            </div>
            <h2>${personaje.name}</h2>
            <span>${traducirEstado(personaje.status)}</span>
        </article>
        `);
        main.append(article);
    });
}

getCharacters(data=> {
    allCharacters = data.results;
    filterCharacters('all');
});
