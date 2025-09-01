import { enableValidation } from "./validate.js";
import '../pages/index.css';
import { createCard } from "./card.js";
import { openModal, closeModal, openImagePopup } from "./modal.js";
import { getUserInfo, getInitialCards, updateUserInfo, addNewCard, updateAvatar} from "./api.js";
import { toggleButtonState } from "./validate.js"

let currentUserId = '';


const cardContainer = document.querySelector(`.places__list`); // Нашли контейнер с карточками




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
editButton.addEventListener('click', () => {
  // подставим текущие значения в форму
  nameInput.value = profileName.textContent;
  jobInput.value = profileDescription.textContent;

  // Получаем список инпутов и кнопку
  const inputList = Array.from(profileForm.querySelectorAll('.popup__input'));
  const buttonElement = profileForm.querySelector('.popup__button');

  // Ручная проверка каждого поля
  inputList.forEach((inputElement) => {
    inputElement.setCustomValidity('');
    if (!inputElement.validity.valid) {
      // если поле невалидно, покажем ошибку
      // можно также вызвать checkInputValidity(...)
    }
  });

  // Переключаем кнопку
  toggleButtonState(inputList, buttonElement, {
    inactiveButtonClass: 'popup__button_disabled'
  });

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
    const name = nameInput.value;
    const about = jobInput.value;

    updateUserInfo({ name, about })
    .then((data) => {
        profileName.textContent = data.name;
        profileDescription.textContent = data.about;
        closeModal(profilePopup);
    })
    .catch(err => {
        console.log('Ошибка при обновлении профиля:', err);
     });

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
  evt.preventDefault();

  const name = cardNameInput.value;
  const link = cardLinkInput.value;

  addNewCard({ name, link })
    .then(cardData => {
      const newCard = createCard(cardData);
      cardContainer.prepend(newCard);
      closeModal(addCardPopup);
      addCardForm.reset(); // очистка формы
    })
    .catch(err => console.error('Ошибка при добавлении карточки:', err));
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


getUserInfo().then(data => {
  currentUserId = data._id; // сохраняем ID текущего пользователя

  profileName.textContent = data.name;
  profileDescription.textContent = data.about;
  document.querySelector('.profile__image').style.backgroundImage = `url(${data.avatar})`;

  getInitialCards().then(cards => {
    cards.forEach(cardData => {
      const card = createCard(cardData, currentUserId);
      cardContainer.append(card); 
    });
  });
});

// === СМЕНА АВАТАРА ===

const avatarButton = document.querySelector('.profile__image');
const avatarPopup = document.querySelector('.popup_type_avatar');
const avatarForm = avatarPopup.querySelector('.popup__form');
const avatarInput = avatarPopup.querySelector('.popup__input_type_avatar-url');
const avatarCloseButton = avatarPopup.querySelector('.popup__close');

// Открытие попапа смены аватара
avatarButton.addEventListener('click', () => {
  avatarInput.value = ''; // очищаем поле
  openModal(avatarPopup);
});

// Закрытие попапа
avatarCloseButton.addEventListener('click', () => {
  closeModal(avatarPopup);
});

// Отправка формы смены аватара
avatarForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const avatarUrl = avatarInput.value;

  updateAvatar(avatarUrl)
    .then(data => {
      document.querySelector('.profile__image').style.backgroundImage = `url(${data.avatar})`;
      closeModal(avatarPopup);
      avatarForm.reset();
    })
    .catch(err => console.log('Ошибка при обновлении аватара:', err));
});




