import { deleteCard, likeCard, unlikeCard } from "./api.js";
import { openImagePopup } from "./modal.js";

function createCard(cardData, currentUserId) {
  const template = document.querySelector('#card-template').content;
  const cardElement = template.querySelector('.card').cloneNode(true);

  const cardImage = cardElement.querySelector('.card__image');
  const cardTitle = cardElement.querySelector('.card__title');
  const likeButton = cardElement.querySelector('.card__like-button');
  const deleteButton = cardElement.querySelector('.card__delete-button');
  const likeCount = cardElement.querySelector('.card__like-count');

  // Установка контента
  cardImage.src = cardData.link;
  cardImage.alt = cardData.name;
  cardTitle.textContent = cardData.name;

  // Количество лайков 
  likeCount.textContent = cardData.likes.length;

  if (cardData.likes.some(user => user._id === currentUserId)) {
    likeButton.classList.add('card__like-button_is-active');
  }

  // Лайк
likeButton.addEventListener('click', () => {
  const liked = likeButton.classList.contains('card__like-button_is-active');
  const request = liked ? unlikeCard(cardData._id) : likeCard(cardData._id);

  request
    .then((updatedCard) => {
      likeCount.textContent = updatedCard.likes.length;

      if (updatedCard.likes.some(user => user._id === currentUserId)) {
        likeButton.classList.add('card__like-button_is-active');
      } else {
        likeButton.classList.remove('card__like-button_is-active');
      }
    })
    .catch(err => console.error('Ошибка лайка:', err));
});

  // Удаление
  deleteButton.addEventListener('click', () => {
    deleteCard(cardData._id)
      .then(() => cardElement.remove())
      .catch(err => console.error('Ошибка при удалении карточки:', err));
  });

  // Открытие попапа картинки
  cardImage.addEventListener('click', () => {
    openImagePopup(cardData.link, cardData.name);
  });

  return cardElement;
}

export { createCard };
