import "./Card.css";
import { getDownloadUrl } from "../../FetchApi/fetchApi";

export default function Card(imageData){
    const cardContaoner = document.createElement('li');
    cardContaoner.className = 'card-container';

    const image = document.createElement('img');
    image.src = imageData.urls.regular;
    image.className = 'card-imge';

    const imageNames = document.createElement('p');
    imageNames.className = 'image-names';
    imageNames.textContent = `${imageData.user.first_name} ${imageData.user.last_name}`;

    const likes = document.createElement('p');
    likes.className = 'card-likes';
    likes.textContent = `${imageData.likes} 💓`;

    const authorPhoto = document.createElement('img');
    authorPhoto.className = 'author-photo';
    authorPhoto.src = imageData.user.profile_image.medium;
    authorPhoto.alt = `Foto de ${imageData.user.first_name}`;

    const date = document.createElement('time');
    date.className = 'card-date';
    date.dateTime = imageData.created_at;
    date.textContent = new Date(imageData.created_at).toLocaleDateString("es-ES");

    const downloadButton = document.createElement('button');
    downloadButton.type= 'button';
    downloadButton.className = 'card-download';
    downloadButton.textContent = 'Descargar';

    downloadButton.addEventListener("click", async () => {
        try {
            const url = await getDownloadUrl(imageData.links.download_location);
            window.location.assign(url);
        } catch (error) {
            console.error("No se pudo descargar la imagen", error)
        }
    })


    cardContaoner.append(image, date, downloadButton, imageNames, likes, authorPhoto);

    return cardContaoner
}