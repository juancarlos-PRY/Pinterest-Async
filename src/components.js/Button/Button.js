import "./Button.css";

export const Button = ({text, fnc = () => {} }) => {
    const button = document.createElement('button');
    button.classList.add("button-primary");
    button.textContent = text;
    button.addEventListener("click", fnc);

    return button;
}