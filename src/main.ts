import { series } from "./data.js";
import { Serie } from "./serie.js";

let seriesTbody: HTMLElement = document.getElementById("series")!;
let averageElm: HTMLElement = document.getElementById("average-seasons")!;
let detailCard: HTMLElement = document.getElementById("series-detail")!;

renderSeriesInTable(series);
averageElm.innerHTML = `Seasons average: ${getAverageSeasons(series)}`;

function renderSeriesInTable(seriesList: Serie[]): void {
  seriesList.forEach((serie) => {
    let trElement = document.createElement("tr");

    trElement.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="#" class="serie-link" data-id="${serie.id}">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;

    seriesTbody.appendChild(trElement);
  });

  const links = document.querySelectorAll(".serie-link");
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const id = Number((event.target as HTMLElement).getAttribute("data-id"));
      const selectedSerie = series.find((s) => s.id === id);
      if (selectedSerie) {
        showSerieDetail(selectedSerie);
      }
    });
  });
}

function showSerieDetail(serie: Serie): void {
  detailCard.innerHTML = `
    <div class="card">
      <img src="${serie.image}" class="card-img-top" alt="${serie.name}">
      <div class="card-body">
        <h5 class="card-title">${serie.name}</h5>
        <p class="card-text">${serie.description}</p>
        <a href="${serie.webpage}" target="_blank" class="btn btn-primary">See more</a>
      </div>
    </div>
  `;
}

function getAverageSeasons(seriesList: Serie[]): number {
  let totalSeasons: number = 0;
  seriesList.forEach((s) => (totalSeasons += s.seasons));
  return Math.round(totalSeasons / seriesList.length);
}
