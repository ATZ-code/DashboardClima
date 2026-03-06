import { getCoordinates, getWeather } from "./service.js";
import { showWeather, showError } from "./ui.js";

const form = document.getElementById("searchForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        showError("Ingrese una ciudad válida");
        return;
    }

    try {
        const location = await getCoordinates(city);
        const weather = await getWeather(location.latitude, location.longitude);

        showWeather(location.name, weather);
    } catch (error) {
        showError("No se pudo obtener la información.");
    }
});
