const movie_id = document.querySelector("#movie_input");
console.log(movie_id.value);
const m_form = document.querySelector("#movie_form");

async function getMovieRecommendations() {
  try {
    const a = document.createElement("a");
    a.href = `https://www.vidking.net/embed/movie/${movie_id.value}?autoplay=true`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error("Error fetching recommendations:", error);
  }
}

m_form.addEventListener("submit", (e) => {
  e.preventDefault();
  getMovieRecommendations();
  movie_id.value = "";
});

const tv_series_id = document.querySelector("#tv_series_input");
console.log(tv_series_id.value);
const tv_form = document.querySelector("#tv_series_form");

async function getTVSeriesRecommendations() {
  try {
    const a = document.createElement("a");
    a.href = `https://www.vidking.net/embed/tv/${tv_series_id.value}/1/8?color=e50914&autoPlay=true&nextEpisode=true&episodeSelector=true`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error("Error fetching recommendations:", error);
  }
}

tv_form.addEventListener("submit", (e) => {
  e.preventDefault();
  getTVSeriesRecommendations();
  tv_series_id.value = "";
});

