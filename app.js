let screenPrice = '10000';
let percentage = '10';
let titleProject
let newTitle = '';
let screensValue
let responsive
let serviceFirst
let serviceFirstPrice
let serviceSecond
let serviceSecondPrice
let allServicePrices;
let servicePercentPrices;



const asking = function() {
    titleProject = prompt('Название проекта');
    screensValue = prompt('шаблонные, с уникальным дизайном, с анимациями');
    responsive = prompt('Нужна ли адаптивная вёрстка?');
    serviceFirst = prompt('Какая услуга вам необходима?');
    serviceFirstPrice = +prompt('Сколько это будет стоить?');
    serviceSecond = prompt('Какая ещё услуга нужна?');
    serviceSecondPrice = +prompt('Сколько это будет стоить?');
}

const getAllServicePrices = function() {
    return serviceFirstPrice + serviceSecondPrice
}

function getFullPrice() {
    return +screenPrice + +allServicePrices
}

const getServicePercentPrices = function() {
    return fullPrice - (fullPrice * (percentage / 100))
}

const getTitle = function() {
    return titleProject[0].toUpperCase() + titleProject.slice(1).toLocaleLowerCase()
}

function getRollbackMessage() {
    if (fullPrice >= 50000) {
        console.log("Делаем скидку 10%");
    } else if (fullPrice >= 20000 && fullPrice < 50000) {
        console.log("Делаем скидку 5%");
    } else if (fullPrice > 0 && fullPrice < 20000) {
        console.log("Никакой скидки!");
    } else if (fullPrice === 0) {
        console.log("Тогда бесплатно!");
    } else if (fullPrice < 0) {
        console.log("Что то пошло не так...");
    }
}






asking();
allServicePrices = getAllServicePrices()
fullPrice = getFullPrice();
servicePercentPrice = getServicePercentPrices();
newTitle = getTitle();
RollbackMessage = getRollbackMessage();





console.log('Название проекта:', newTitle);
console.log('Особенности проекта:', screensValue);
console.log('Нужна ли адаптивная вёрстка?:', responsive);
console.log('Какая услуга вам необходима?:', serviceFirst);
console.log('Стоимость первой услуги:', serviceFirstPrice);
console.log('Какая ещё услуга нужна?:', serviceSecond);
console.log('Стоимость второй услуги:', serviceSecondPrice,);
console.log('Итоговая сумма:', fullPrice);
console.log('Итоговая сумма за вычетом процента подрядчику:', servicePercentPrice);