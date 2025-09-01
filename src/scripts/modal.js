const imagePopup = document.querySelector('.popup_type_image'); // нашли сам попап
const popupImage = imagePopup.querySelector('.popup__image'); // изображение внутри попапа
const popupCaption = imagePopup.querySelector('.popup__caption');  // подпись к картинке


// открытие попапа
function openModal(popup){
    popup.classList.add('popup_is-opened');
    document.addEventListener('keydown', handleEscClose);
}

// закрытие попапа
function closeModal(popup){
    popup.classList.remove('popup_is-opened')
    document.addEventListener('keydown', handleEscClose);
}

// открытие попапа с изображением
function openImagePopup(link, name) {
    popupImage.src = link;
    popupImage.alt = name;
    popupCaption.textContent = name;

    openModal(imagePopup);
}

function handleEscClose(evt) {
  if (evt.key === 'Escape') {
    const openedPopup = document.querySelector('.popup_is-opened');
    if (openedPopup) {
      closeModal(openedPopup);
    }
  }
}

export { openModal, closeModal, handleEscClose, openImagePopup };