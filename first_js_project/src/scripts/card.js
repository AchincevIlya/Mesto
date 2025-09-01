import { openImagePopup } from "./modal.js";

function createCard(cardData){ // создаем функцию, которая принимает name и link
    const template = document.querySelector(`#card-template`).content; //получаем доступ к шаблонному содержимому template
    const cardElement = template.querySelector(`.card`).cloneNode(true); //клонируем карточку 

    const cardImage = cardElement.querySelector(`.card__image`);// находим изображение и заголовок 
    const cardTitle = cardElement.querySelector(`.card__title`);
    const likeButton = cardElement.querySelector(`.card__like-button`); // находим кнопки лайка и удаления
    const deleteButton = cardElement.querySelector(`.card__delete-button`);

    cardImage.src = cardData.link; // Устанавливаем изображение
    cardImage.alt = cardData.name; // описание 
    cardTitle.textContent = cardData.name; // заголовок

    // фнукция лайк карточки 
    likeButton.addEventListener('click', () => {
        likeButton.classList.toggle('card__like-button_is-active');
    });

    //функция карточки удаления
    deleteButton.addEventListener('click', () => {
        cardElement.remove();
    });

    // открытие картинки в попапе
    cardImage.addEventListener('click', () => {
        openImagePopup(cardData.link, cardData.name);
    });

    return cardElement; // возращаем готовую карточку
}

export {createCard};