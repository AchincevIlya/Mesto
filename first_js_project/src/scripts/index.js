import { enableValidation } from "./validate.js";
import { initialCards } from "./cards.js";
import '../pages/index.css';
import { createCard } from "./card.js";
import { openModal, closeModal } from "./modal.js";


const cardContainer = document.querySelector(`.places__list`); // Нашли контейнер с карточками



//Добавление карточек на страницу
initialCards.forEach((cardData) => {
    const card = createCard(cardData); // создали
    cardContainer.append(card);// кинули в конец списка
})


// редактирование попапа, сохранение текущих данных изж профиля, обновление данных при сохранении, закрытие попапа

// кнопка редактирвоать профиль
const editButton = document.querySelector('.profile__edit-button');
// попап редактирования профиля 
const profilePopup = document.querySelector('.popup_type_edit');
// кнопка закрытия попапа 
const closeProfileButton = document.querySelector('.popup__close');
//находим элементы профиля на странице
const profileName = document.querySelector('.profile__title'); // имя пользователя
const profileDescription = document.querySelector('.profile__description'); // описание профиля

// находим поля формы(инпуты)
const nameInput = document.querySelector('.popup__input_type_name'); // поле имени
const jobInput = document.querySelector('.popup__input_type_description'); // поле о себе 

// находим форму наконец-то
const profileForm = document.querySelector('.popup__form');

// клик на кнопку "редактировать"
editButton.addEventListener('click', () =>{
    // подставим текущие значения в поле формы
    nameInput.value = profileName.textContent;
    jobInput.value = profileDescription.textContent;

    //открываем попап
    openModal(profilePopup);
});

//закрытие попапа
closeProfileButton.addEventListener('click', () => {
    closeModal(profilePopup);
});

// сохранение изменений
profileForm.addEventListener('submit',(evt) => {
    evt.preventDefault(); //отключение перезагрузки страницы

    //обновляем значения инпутов
    profileName.textContent = nameInput.value;
    profileDescription.textContent = jobInput.value;

    closeModal(profilePopup);
});

// добавление карточек, работа с попапом добавления

// кнопка "Добавить карточку"
const addCardButton = document.querySelector(`.profile__add-button `);
// Попап добавления карточки
const addCardPopup = document.querySelector(`.popup_type_new-card`);
// форма добавления карточки
const addCardForm = addCardPopup.querySelector(`.popup__form`);
// Поля ввода 
const cardNameInput = addCardPopup.querySelector(`.popup__input_type_card-name`);
const cardLinkInput = addCardPopup.querySelector(`.popup__input_type_url`);
//Кнопка закрытия попапа
const closeAddCardButton = addCardPopup.querySelectorAll(`.popup__close`);

closeAddCardButton.forEach((btn) => {
    btn.addEventListener('click', (evt) => {
        const popup = evt.target.closest('.popup');
        closeModal(popup);
    });
});

//Начинаем прописывать действия, кнопка +
addCardButton.addEventListener('click', () => {
    //Очищаем поля
    cardNameInput.value = '';
    cardLinkInput.value = '';

    //открываем окно
    openModal(addCardPopup);
})

// Форма "добавить карточку"
addCardForm.addEventListener('submit', (evt) => {
    evt.preventDefault(); // отменяем отправку формы

    // получаем данные из инпутов
    const name = cardNameInput.value;
    const link = cardLinkInput.value;

    //Создаем карточку
    const newCard = createCard({name, link});
    //добавляем в начало списка
    cardContainer.prepend(newCard);
    //Закрываем попап
    closeModal(addCardPopup);
});


enableValidation({
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible'
});

document.addEventListener('mousedown', (evt) => {
  const popup = evt.target.closest('.popup');
  if (popup && evt.target === popup) {
    closeModal(popup);
  }
});



