const API_KEY = 'SUA_API_KEY_AQUI';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const categoriesContainer = document.getElementById("categorias");

const categories = [
    { title: "Comédia", url: "/discover/movie?with_genres=35" },
    { title: "Terror", url: "/discover/movie?with_genres=27" },
    { title: "Romance", url: "/discover/movie?with_genres=10749" },
    { title: "Documentários", url: "/discover/movie?with_genres=99" }
];

function scrollRow(id, amount) {
    const row = document.getElementById(id);
    row.scrollBy({
        left: amount,
        behavior: "smooth"
    });
}

function openModal(title, description) {
    document.getElementById("modaltitulo").innerText = title;
    document.getElementById("modaldesc").innerText =
        description || "Sem descrição disponível";

    document.getElementById("moviemodal").style.display = "flex";
}

function closeModal() {
    document.getElementById("moviemodal").style.display = "none";
}

window.onclick = function (e) {
    const modal = document.getElementById("moviemodal");
    if (e.target === modal) {
        closeModal();
    }
};

function createCategorySection(title, id) {
    return `
    <section class="movies">
        <h2>${title}</h2>
        <div class="row-container">
            <button class="scroll-btn left"
            onclick="scrollRow('${id}', -300)">‹</button>

            <div class="movies-row" id="${id}"></div>

            <button class="scroll-btn right"
            onclick="scrollRow('${id}', 300)">›</button>
        </div>
    </section>
    `;
}

function populateRow(rowId, movies) {
    const row = document.getElementById(rowId);
    row.innerHTML = "";

    movies.forEach(movie => {

        if (!movie.poster_path) return;

        const img = document.createElement("img");
        img.src = `${IMAGE_BASE_URL}${movie.poster_path}`;
        img.alt = movie.title;

        img.onclick = () => {
            openModal(movie.title, movie.overview);
        };

        row.appendChild(img);
    });
}

async function loadCategories() {

    for (let i = 0; i < categories.length; i++) {

        const { title, url } = categories[i];
        const rowId = `row${i}`;

        categoriesContainer.innerHTML +=
            createCategorySection(title, rowId);

        try {

            const response = await fetch(
                const API_KEY = 'SUA_API_KEY_AQUI';
            );

            const data = await response.json();
            populateRow(rowId, data.results);

        } catch (error) {
            console.error(error);
        }
    }
}

loadCategories();