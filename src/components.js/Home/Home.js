import './Home.css';

export default function Home() {
    const homeContainer = document.createElement('div');
    homeContainer.className = 'home-container';

    const imagesContent = document.createElement('ul');
    imagesContent.className = 'image-container';

    homeContainer.append(imagesContent);

    return homeContainer;
}