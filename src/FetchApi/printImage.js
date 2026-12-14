import Card from "../components.js/Card/Card";
import fetchApi from "./fetchApi";

let initialImage = null;

export default async  function printImage(query){
    const homeContainer = document.querySelector('.image-container');

    if(homeContainer) homeContainer.innerHTML = ``;

    try {
        let result;

        if(query === undefined && initialImage) {
            result = initialImage;
        }else {
            result = await fetchApi(query);

            if(query === undefined) {
                initialImage = result;
            }
        }

        result.forEach(image => {
            const newCard = Card(image);
            homeContainer.appendChild(newCard);
        });
    } catch (error) {
        console.error('Error en printImage', error);
    }
}