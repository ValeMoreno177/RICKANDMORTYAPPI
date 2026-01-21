const url = 'https://rickandmortyapi.com/api/character/'
const container = document.querySelector('.container')

const getData = (url) => fetch(url).then(res => res.json())

const createCard = (character) => {
  const card = document.createElement('div')
  card.className = 'card'
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">
        <img src="${character.image}">
        <h2>${character.name}</h2>
      </div>
      <div class="card-back">
        <p><strong>Estado:</strong> ${character.status}</p>
        <p><strong>Especie:</strong> ${character.species}</p>
        <p><strong>Género:</strong> ${character.gender}</p>
        <p><strong>Origen:</strong> ${character.origin.name}</p>
        <p><strong>Ubicación:</strong> ${character.location.name}</p>
      </div>
    </div>
  `
  return card
}

const page = Math.floor(Math.random() * 42) + 1

getData(`${url}?page=${page}`)
  .then(data => {
    container.innerHTML = ''
    data.results.forEach(character => {
      container.appendChild(createCard(character))
    })
  })
  .catch(err => console.log(err))


const inputSearch = document.getElementById('inputSearch')
const btnSearch = document.getElementById('btnSearch')
const noResults = document.getElementById('noResults')

const filterCards = () => {
  const search = inputSearch.value.toLowerCase().trim()
  const cards = document.querySelectorAll('.card')
  let found = false

  cards.forEach(card => {
    const name = card.querySelector('h2').textContent.toLowerCase()

    if (name.includes(search)) {
      card.style.display = 'block'
      found = true
    } else {
      card.style.display = 'none'
    }
  })

  // Mostrar / ocultar mensaje
  noResults.style.display = found ? 'none' : 'block'
}

/* Botón buscar */
btnSearch.addEventListener('click', filterCards)

/* Escribir y borrar */
inputSearch.addEventListener('input', () => {
  if (inputSearch.value.trim() === '') {
    document.querySelectorAll('.card').forEach(card => {
      card.style.display = 'block'
    })
    noResults.style.display = 'none'
  } else {
    filterCards()
  }
})