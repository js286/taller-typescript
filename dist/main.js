import { series } from "./data.js";
import { Serie } from "./serie.js";
let seriesTbody = document.getElementById("series");
let averageElm = document.getElementById("average-seasons");
renderSeriesInTable(series);
averageElm.innerHTML = `${getAverageSeasons(series)} temporadas (promedio)`;
function renderSeriesInTable(seriesList) {
    console.log("Mostrando series...");
    seriesList.forEach((serie) => {
        let trElement = document.createElement("tr");
        trElement.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="${serie.webpage}" target="_blank">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
        seriesTbody.appendChild(trElement);
    });
}
function getAverageSeasons(seriesList) {
    let totalSeasons = 0;
    seriesList.forEach((s) => (totalSeasons += s.seasons));
    return Math.round(totalSeasons / seriesList.length);
}
//# sourceMappingURL=main.js.map