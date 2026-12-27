const form = document.querySelector("#recordForm");
const message = document.querySelector("#formMessage");

const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
 
const fields = {
    name: document.querySelector("#name"),
    date: document.querySelector("#date"),
    time: document.querySelector("#time"),
};
 
function validateName(value) {
    const name = value.trim();
    if (name === "") return "Введите имя.";
    if (name.length < 2) return "Имя должно содержать не менее 2 символов.";
    if (name.length > 20) return "Имя должно содержать не более 20 символов.";
    return "";
}

function validateDate(value) {
    if (value === "") return "Выберите дату.";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(value + "T00:00:00");
    if (selectedDate < today) return "Дата не может быть в прошлом.";
    return "";
}

function validateTime(value) {
    if (value === "") return "Выберите время.";
    if (value < "10:00" || value > "16:00") return "Выберите время с 10:00 до 16:00.";
    return "";
}

function showError(field, errorId, errorText) {
    document.querySelector(`#${errorId}`).textContent = errorText;
    field.setAttribute("aria-invalid", errorText ? "true" : "false");
    return errorText === "";
}
 
function validateField(name) {
    let error = "";
 
    switch (name) {
        case "name":
            error = validateName(fields.name.value);
            return showError(fields.name, "nameError", error);
 
        case "date":
            error = validateDate(fields.date.value);
            return showError(fields.date, "dateError", error);
 
        case "time":
            error = validateTime(fields.time.value);
            return showError(fields.time, "timeError", error);
 
        default:
            return true;
    }
}
 
function validateForm() {
    return [
        validateField("name"),
        validateField("date"),
        validateField("time"),
    ].every(result => result === true);
}
 
Object.entries(fields).forEach(([name, field]) => {
    field.addEventListener("blur", () => validateField(name));
 
    const eventName = "input";
 
    field.addEventListener(eventName, () => {
        if (field.getAttribute("aria-invalid") === "true") {
            validateField(name);
        }
    });
});
 
form.addEventListener("submit", (event) => {
    event.preventDefault();
 
    if (!validateForm()) {
       message.textContent = "Исправьте ошибки в отмеченных полях.";
 
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
    }

    const userName = fields.name.value.trim();
    const userDate = fields.date.value;
    const userTime = fields.time.value;

    alert(
        `Ваша заявка принята!\n\n` +
        `Клиент: ${userName}\n` +
        `Дата визита: ${userDate}\n` +
        `Время визита: ${userTime}`
    );

    // Меняем цвет кнопки и закругляем её. Меняем сам текст и его цвет
    submitBtn.style.backgroundColor = "green";
    submitBtn.style.color = "white";
    submitBtn.style.borderRadius = "20px";
    submitBtn.innerHTML = "<strong>Заявка оформлена! :)</strong>";

    // Меняем цвет заголовка формы и добавляем нижнее подчёркивание жёлтого цвета
    formTitle.style.color = "blue";
    formTitle.style.borderBottom = "5px solid yellow";
    formTitle.style.paddingBottom = "6px";

    message.textContent = "Данные успешно отправлены!";
    form.reset();
});