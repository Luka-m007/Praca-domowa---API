let currentPage = 1
let currentName = ''
let currentStatus = 'alive'

const BASE_URL = 'https://rickandmortyapi.com/api/character'
const searchInput = document.getElementById('searchInput')
const radioButtons = document.querySelectorAll('input[name="status"]')
const prevButton = document.getElementById('prevButton')
const nextButton = document.getElementById('nextButton')

async function fetchCharacters(page, name, status) {
	try {
		const response = await fetch(`${BASE_URL}/?page=${page}&name=${name}&status=${status}`)
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`)
		}
		const data = await response.json()
		return data
	} catch (error) {
		console.error('Wystąpił błąd podczas pobierania postaci:', error)
	}
}

function createImgCard(character) {
	const card = document.createElement('div')
	card.classList.add('character-card')

	const img = document.createElement('img')
	img.classList.add('character-image')
	img.src = character.image
	img.alt = character.name

	const name = document.createElement('h3')
	name.classList.add('character-name')
	name.textContent = character.name

	const status = document.createElement('p')
	status.classList.add('character-status')
	status.textContent = `Status: ${character.status}`

	const species = document.createElement('p')
	species.classList.add('character-species')
	species.textContent = `Gatunek: ${character.species}`

	card.append(img, name, status, species)
	return card
}

function renderCharacters(data) {
	const charactersContainer = document.querySelector('.container')
	if (data && data.results) {
		charactersContainer.innerHTML = ''
		data.results.forEach(element => {
			charactersContainer.appendChild(createImgCard(element))
		})
	} else {
		charactersContainer.innerHTML = '<p>Nie znaleziono postaci spełniających kryteria wyszukiwania.</p>'
	}
}

async function loadCharacters() {
	const data = await fetchCharacters(currentPage, currentName, currentStatus)
	renderCharacters(data)
}

loadCharacters()

searchInput.addEventListener('input', event => {
	currentName = event.target.value
	currentPage = 1
	loadCharacters()
})

radioButtons.forEach(radio => {
	radio.addEventListener('change', event => {
		currentStatus = event.target.value
		currentPage = 1
		loadCharacters()
	})
})

prevButton.addEventListener('click', () => {
	currentPage--
	loadCharacters()
})

nextButton.addEventListener('click', () => {
	currentPage++
	loadCharacters()
})
