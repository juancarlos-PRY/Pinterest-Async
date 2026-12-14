import { Button } from "../Button/Button";
import "./header.css";
import pinterestLogo from "./pinterest.png";
import campana from "../../Icons/campana.png";
import mensaje from "../../Icons/mensaje.png";
import usuario from "../../Icons/usuario.png";
import printImage from "../../FetchApi/printImage";
import menu from "../../Icons/menu.png";

export default function Header(container = document.querySelector("#app")) {
const header = document.createElement("header");
header.className = "header-start";

const menuButton = document.createElement("button");
menuButton.type = "button";
menuButton.className = "menu-button";
menuButton.setAttribute("aria-label", "Abrir menú");
menuButton.setAttribute("aria-expanded", "false");

const menuImage = document.createElement("img");
menuImage.src = menu;
menuImage.alt = "";
menuButton.append(menuImage);

const img = document.createElement("img");
img.className = "imge-primary";
img.src = pinterestLogo;

const explore = Button({ text: "Explorar" });
explore.classList.add("button-secondary");
explore.addEventListener("click", () => {
    window.location.href = "/explore.html";
});

const create = Button({ text: "Crear" });
create.classList.add("button-secondary");
create.addEventListener("click", () => {
    window.location.href = "/create.html";
});

const searchBox = document.createElement("div");
searchBox.className = "search-box";

const search = document.createElement("input");
search.className = "search-bar";
search.placeholder = "Buscar";

img.addEventListener("click", async () => {
    search.value = "";
    await printImage();
})



const buscarImages = async () => {
    const query = search.value.trim();
    if (!query) return;

    search.value = "";
    await printImage(query);
};

const searchIcon = document.createElement("button");
searchIcon.type = "button";
searchIcon.textContent = "🔎";
searchIcon.className = "search-icon";
searchIcon.setAttribute("aria-label", "Buscar");

searchIcon.addEventListener("click", buscarImages);

search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
    buscarImages();
    }
});

const nav = document.createElement("nav");
nav.className = "nav-menu";

const headerActions = document.createElement("div");
headerActions.className = "header-actions";

[
    [campana, "Notificaciones"],
    [mensaje, "Mensajes"],
    [usuario, "Perfil"],
].forEach(([src, alt]) => {
    const icon = document.createElement("img");
    icon.src = src;
    icon.alt = alt;
    icon.className = "header-icon";
    headerActions.append(icon);
});

nav.append(
    Button({
    text: "Inicio",
    fnc: () => {
        window.location.href = "/";
    },
    }),
    explore,
    create,
);

const menuPanel = document.createElement("div");
menuPanel.className = "menu-panel";
menuPanel.append(nav, headerActions);

menuButton.addEventListener("click", () => {
    const isOpen = menuPanel.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

searchBox.append(search, searchIcon);
header.append(img, menuButton, menuPanel, searchBox);
container.append(header);
}
