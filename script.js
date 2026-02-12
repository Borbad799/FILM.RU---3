const moviesEl = document.getElementById("movies");
const search = document.getElementById("search");

const movies = [
  { title: "Иллюзия обмана 3", year: 2025, rating: "6.9", poster: "images/film1.jpg", },
  { title: "Праздники", year: 2025, rating: "5.7", poster: "images/film2.jpg" },
  { title: "Нечжа побеждает царя драконов", year: 2025, rating: "6.5", poster: "images/film3.jpg" },
  { title: "Август", year: 2025, rating: 6.8, poster: "images/film4.jpg" },
  { title: "Волчок", year: 2025, rating: 7.4, poster: "images/film5.jpg" },
  { title: "Сандокан", year: 2025, rating: 5.6, poster: "images/film6.jpg" },
  { title: "Зверополис 2", year: 2025, rating: 6.9, poster: "images/film7.jpg" },
  { title: "Безумный Макс", year: 2015, rating: 6.5, poster: "images/film8.jpg" },
  { title: "Человек-паук: Паутина вселенных", year: 2023, rating: 8.8, poster: "images/film9.jpg" },
  { title: "Суперсемейка", year: 2004, rating: 8.9, poster: "images/film10.jpg" },
  { title: "Ранго", year: 2011, rating: 7.3, poster: "images/film11.jpg" },
  { title: "Побег из курятника", year: 2000, rating: 8.5, poster: "images/film12.jpg" },
  { title: "ВАЛЛ-И", year: 2008, rating: 8.3, poster: "images/film13.jpg" },
  { title: "Кубо. Легенда о самурае", year: 2016, rating: 7.2, poster: "images/film14.jpg" },
  { title: "Митчеллы против машин", year: 2021, rating: 6.6, poster: "images/film15.jpg" },
  { title: "Паприка", year: 2006, rating: 6.8, poster: "images/film16.jpg" },
  { title: "Вверх", year: 2009, rating: 7.9, poster: "images/film17.jpg" },
  { title: "Коралина в стране кошмаров", year: 2009, rating: 6.8, poster: "images/film18.jpg" },
  { title: "Ходячий замок", year: 2004, rating: 8.2, poster: "images/film19.jpg" },
  { title: "Барашек Шон", year: 2015, rating: 8.5, poster: "images/film20.jpg" },
  { title: "Рататуй", year: 2007, rating: 7.9, poster: "images/film21.jpg" },
  { title: "Лего. Фильм", year: 2014, rating: 7.7, poster: "images/film22.jpg" },
  { title: "Остров собак", year: 2018, rating: 7.3, poster: "images/film23.jpg" },
  { title: "Моана", year: 2016, rating: 7.4, poster: "images/film24.jpg" },
  { title: "Облачно, возможны осадки в виде фрикаделек", year: 2009, rating: 6.9, poster: "images/film25.jpg" },
  { title: "Холодное сердце", year: 2013, rating: 7.1, poster: "images/film26.jpg" },
  { title: "Головоломка", year: 2015, rating: 6.7, poster: "images/film27.jpg" },
  { title: "Паранорман или Как приручить зомби", year: 2012, rating: 6.2, poster: "images/film28.jpg" },
  { title: "В поисках Немо", year: 2003, rating: 8.5, poster: "images/film29.jpg" },
  { title: "Я краснею", year: 2023, rating: 8.8, poster: "images/film30.jpg" },
  { title: "Лило и Стич", year: 2002, rating: 7.3, poster: "images/film31.jpg" },
  { title: "Тайна Коко", year: 2017, rating: 7.7, poster: "images/film32.jpg" },
  { title: "Душа", year: 2020, rating: 6.1, poster: "images/film33.jpg" },
  { title: "Я потеряла своё тело", year: 2019, rating: 8.3, poster: "images/film34.jpg" },
  { title: "Как приручить дракона", year: 2010, rating: 7.9, poster: "images/film35.jpg" },
  { title: "Кунг-Фу Панда", year: 2008, rating: 8.2, poster: "images/film36.jpg" },
  { title: "Кот в сапогах: Последнее желание", year: 2022, rating: 6.9, poster: "images/film37.jpg" },
  { title: "Шрэк 2", year: 2004, rating: 9.1, poster: "images/film38.jpg" },
  { title: "Энканто", year: 2021, rating: 6.1, poster: "images/film39.jpg" },
  { title: "Похождения императора", year: 2000, rating: 7.4, poster: "images/film40.jpg" }
];

function render(list) {
  moviesEl.innerHTML = "";
  list.forEach(m => {
    moviesEl.innerHTML += `
        <div class="movie">
           <div class="rating">⭐ ${m.rating}</div>
            <img src="${m.poster}" >
            <div class="movie-info">
                <div class="movie-title">${m.title}</div>
                <div class="movie-year">${m.year}</div>
            </div>
        </div>
    `;
  });

}

search.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  render(movies.filter(m => m.title.toLowerCase().includes(value)));
});
render(movies);

const content = document.querySelector('.content');
const topbar = document.querySelector('.topbar');
content.addEventListener('scroll', () => {
  if (content.scrollTop > 5) {
    topbar.classList.add('stuck');
  } else {
    topbar.classList.remove('stuck');
  }
});

// Находим элементы модального окна
const modal = document.getElementById("movie-modal");
const closeModal = document.querySelector(".close-modal");
function render(list) {
  moviesEl.innerHTML = "";
  list.forEach(m => {
    const movieDiv = document.createElement("div");
    movieDiv.className = "movie";
    movieDiv.innerHTML = `
            <div class="rating">★ ${m.rating}</div>
            <img src="${m.poster}" alt="${m.title}">
            <div class="movie-info">
                <div class="movie-title">${m.title}</div>
                <div class="movie-year">${m.year}</div>
            </div>
        `;
    movieDiv.onclick = () => {
      document.getElementById("modal-img").src = m.poster;
      document.getElementById("modal-title").innerText = m.title;
      document.getElementById("modal-year").innerText = m.year;
      document.getElementById("modal-rating").innerText = m.rating;
      modal.style.display = "flex";
    };
    moviesEl.appendChild(movieDiv);
  });
}

closeModal.onclick = () => {
  modal.style.display = "none";
};
window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

//наж на войти 
const loginBtn = document.querySelector('.login-top');
const loginModal = document.getElementById('login-modal');
loginBtn.onclick = (e) => {
  e.preventDefault();
  loginModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closeLogin() {
  loginModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}
window.addEventListener('click', (e) => {
  if (e.target === loginModal) closeLogin();
});

// клик на сериалы 
window.onload = () => {
  const btn = document.getElementById("trendsBtn");

  btn.onclick = (e) => {
    e.preventDefault();

    const moviesBox = document.getElementById("movies");
    const items = moviesBox.children; // ВСЕ фильмы, какие есть

    for (let i = 0; i < items.length; i++) {
      if (i < 5) {
        items[i].style.display = "block";
      } else {
        items[i].style.display = "none";
      }
    }
  };
};

// клик на смотрет онлайн
window.onload = () => {
  const trendsBtn = document.getElementById("trendsBtn");
  const allBtn = document.getElementById("allBtn");
  trendsBtn.onclick = (e) => {
    e.preventDefault();
    const moviesBox = document.getElementById("movies");
    const items = moviesBox.children;
    for (let i = 0; i < items.length; i++) {
      items[i].style.display = i < 5 ? "block" : "none";
    }
  };
  // СМОТРЕТЬ ОНЛАЙН — ВСЕ ФИЛЬМЫ
  allBtn.onclick = (e) => {
    e.preventDefault();

    const moviesBox = document.getElementById("movies");
    const items = moviesBox.children;

    for (let i = 0; i < items.length; i++) {
      items[i].style.display = "block";
    }
  };
};

// клик на подборки 
const btn = document.getElementById("podborkiBtn");

btn.onclick = function (e) {
  e.preventDefault();
  const movies =
    document.querySelectorAll(".movie-card, .film-card, .card, .movie");

  // если ничего не нашли — сразу стоп
  if (movies.length === 0) {
    console.log("Карточки фильмов не найдены");
    return;
  }
  for (let i = 0; i < movies.length; i++) {
    movies[i].style.display = "none";
  }
  for (let i = movies.length - 7; i < movies.length; i++) {
    if (movies[i]) {
      movies[i].style.display = "block";
    }
  }
};
