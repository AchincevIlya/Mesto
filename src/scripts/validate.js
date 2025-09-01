//Функция, показывающая ошибку под полем
function showInputError(formElement, inputElement, errorMessage, settings){
    const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
    inputElement.classList.add(settings.inputErrorClass);
    errorElement.textContent = errorMessage;
    errorElement.classList.add(settings.errorClass);
}
//Функция, скрывающая ошибку под формой
function hideInputError(formElement, inputElement, settings){
    const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
    inputElement.classList.remove(settings.inputErrorClass);
    errorElement.textContent = '';
    errorElement.classList.remove(settings.errorClass);
}
// Проверка валидности одного инпута
function checkInputValidity(formElement, inputElement, settings) {
  // Сброс кастомной ошибки на всякий случай перед проверкой
  inputElement.setCustomValidity('');

  if (!inputElement.validity.valid) {
    if (inputElement.validity.valueMissing) {
      inputElement.setCustomValidity('Это поле обязательно');
    } else if (inputElement.validity.tooShort || inputElement.validity.tooLong) {
      if (inputElement.name === 'name') {
        inputElement.setCustomValidity('Введите от 2 до 40 символов');
      } else if (inputElement.name === 'description') {
        inputElement.setCustomValidity('Введите от 2 до 200 символов');
      } else if (inputElement.name === 'place-name') {
        inputElement.setCustomValidity('Введите от 2 до 30 символов');
      }
    } else if (inputElement.validity.typeMismatch && inputElement.type === 'url') {
      inputElement.setCustomValidity('Введите корректный URL');
    }

    // ВАЖНО: только теперь читаем validationMessage
    showInputError(formElement, inputElement, inputElement.validationMessage, settings);
  } else {
    hideInputError(formElement, inputElement, settings);
  }
}

// Переключаем активность кнопки
function toggleButtonState(inputs, buttonElement,settings){

    const hasInvalidInput = inputs.some((input) => !input.validity.valid );

    if (hasInvalidInput){
        buttonElement.classList.add(settings.inactiveButtonClass);
        buttonElement.disabled = true;
    }
    else {
        buttonElement.classList.remove(settings.inactiveButtonClass);
        buttonElement.disabled = false;
    }
    
}
// Вешаем слушатели на форму 
function setEventListeners(formElement, settings){
    const inputList = Array.from(formElement.querySelectorAll(settings.inputSelector));
    const buttonElement = formElement.querySelector(settings.submitButtonSelector);

    toggleButtonState(inputList, buttonElement, settings);

    inputList.forEach((inputElement) => {
        inputElement.addEventListener('input', function(){
            checkInputValidity(formElement, inputElement, settings);
            toggleButtonState(inputList, buttonElement, settings);
        });
    });
}

//Пишем основную функцию, заупскающую валидацию на всех формах
function enableValidation(settings) {
    const formList = Array.from(document.querySelectorAll(settings.formSelector));
    formList.forEach((formElement) => {
        setEventListeners(formElement, settings);
    });
}

// Остался эскпорт
export {enableValidation};
export { toggleButtonState };

