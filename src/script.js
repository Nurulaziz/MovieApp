 // Array data film
  const films = [
  {
    title: "Laskar Pelangi",
    year: 2008,
    thumbnail: "images/thumbnail/laskarPelangi.png",
    favorite: true,
    played: true
  },
  {
    title: "Gundala",
    year: 2019,
    thumbnail: "images/thumbnail/gundala.png",
    favorite: false,
    played: false
  },
  {
    title: "KKN di Desa Penari",
    year: 2022,
    thumbnail: "images/thumbnail/desaPenari.png",
    favorite: true,
    played: true
  },
  {
    title: "Nanti Kita Cerita Tentang Hari Ini",
    year: 2020,
    thumbnail: "images/thumbnail/nkcthi.jpg",
    favorite: false,
    played: false
  },
  {
    title: "Dilan 1990",
    year: 2018,
    thumbnail: "images/thumbnail/dilan1990.jpg",
    favorite: true,
    played: true
  },
  {
    title: "Dua Garis Biru",
    year: 2019,
    thumbnail: "images/thumbnail/duaGarisBiru.jpg",
    favorite: false,
    played: true
  },
  {
    title: "Habibie & Ainun",
    year: 2012,
    thumbnail: "images/thumbnail/habibieAinun.jpg",
    favorite: true,
    played: true
  },
  {
    title: "Ayat-Ayat Cinta",
    year: 2008,
    thumbnail: "images/thumbnail/ayatAyatCinta.jpg",
    favorite: false,
    played: false
  },
  {
    title: "Imperfect",
    year: 2019,
    thumbnail: "images/thumbnail/imperfect.jpg",
    favorite: false,
    played: false
  },
  {
    title: "Perahu Kertas",
    year: 2012,
    thumbnail: "images/thumbnail/perahuKertas.jpg",
    favorite: true,
    played: true
  },
  {
    title: "Ada Apa dengan Cinta?",
    year: 2002,
    thumbnail: "images/thumbnail/aadc.jpg",
    favorite: false,
    played: true
  },
  {
    title: "Milea: Suara dari Dilan",
    year: 2020,
    thumbnail: "images/thumbnail/milea.jpg",
    favorite: false,
    played: false
  },
  {
    title: "Miracle in Cell No. 7",
    year: 2022,
    thumbnail: "images/thumbnail/miracleCell7.jpg",
    favorite: false,
    played: false
  }];




    // const filmList = document.getElementById("film-list");

//     // Render card untuk setiap film
// films.forEach(film => {
//       const card = document.createElement("div");
//       card.className = "bg-white rounded-lg shadow hover:shadow-lg transition p-4";

//       card.innerHTML = `
//         <img src="${film.thumbnail}" alt="${film.title}" class="rounded mb-4 w-full">
//         <h2 class="text-xl font-semibold">${film.title}</h2>
//         <p class="text-gray-500">${film.year}</p>
//       `;

//       filmList.appendChild(card);
//     });

let showFavoritesOnly = false;

const filmList = document.getElementById("film-list");
const toggleBtn = document.getElementById("toggleBtn");

function renderFilms() {
  filmList.innerHTML = "";

  const displayedFilms = showFavoritesOnly
    ? films.filter(film => film.favorite)
    : films;

  displayedFilms.forEach((film, index) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow hover:shadow-lg p-3 transition";

    card.innerHTML = `
      <img src="${film.thumbnail}" alt="${film.title}" class="rounded w-full h-40 object-cover mb-2">
      <h2 class="text-sm font-bold">${film.title}</h2>
      <p class="text-xs text-gray-500 mb-2">${film.year}</p>
      <button class="favorite-btn text-sm ${film.favorite ? 'text-red-600' : 'text-gray-400'}" data-index="${index}">
        ${film.favorite ? '❤️ Favorit' : '🤍 Tambah Favorit'}
      </button>
    `;

    filmList.appendChild(card);
  });

  // Tambahkan event listener untuk tombol favorit
  document.querySelectorAll(".favorite-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      films[idx].favorite = !films[idx].favorite;
      renderFilms(); // Refresh tampilan
    });
  });
}

// Toggle Semua ↔ Favorit
toggleBtn.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;
  toggleBtn.textContent = showFavoritesOnly ? "Tampilkan Semua 🎬" : "Tampilkan Favorit ❤️";
  renderFilms();
});

// Pertama kali load
renderFilms();