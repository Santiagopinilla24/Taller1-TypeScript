import { Serie } from './serie.js';
import { seriesData } from './data.js';

function createSeriesTable(series: Serie[]): void {
    const tableBody = document.getElementById('series-table-body');
    const averageSeasonsElement = document.getElementById('average-seasons');
    
    if (!tableBody || !averageSeasonsElement) return;

    tableBody.innerHTML = '';

    const totalSeasons = series.reduce((sum, serie) => sum + serie.seasons, 0);
    const averageSeasons = totalSeasons / series.length;

    series.forEach(serie => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${serie.id}</td>
            <td>${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;
        
        tableBody.appendChild(row);
    });

    averageSeasonsElement.textContent = `Seasons average: ${averageSeasons.toFixed(0)}`;
}


document.addEventListener('DOMContentLoaded', () => {
    createSeriesTable(seriesData);
});