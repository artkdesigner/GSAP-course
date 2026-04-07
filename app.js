let screenPrice = '10000';
let percentage = '10';
let titleProject
let newTitle = '';
let screensValue
let responsive
let serviceFirst
// let serviceFirstPrice
let serviceSecond
// let serviceSecondPrice
let fullPrice
let allServicePrices;
let servicePercentPrices;
let rollbackMessage;






const checkIsNumber = function(x) {
    return !isNaN(parseFloat(x)) && isFinite(x)
}

const asking = function() {
    titleProject = prompt('Название проекта');
    screensValue = prompt('шаблонные, с уникальным дизайном, с анимациями');
    responsive = prompt('Нужна ли адаптивная вёрстка?');
}

const getAllServicePrices = function() {
    let sum = 0

    for (let i = 0; i < 2; i++) {

        if (i === 0) {
            serviceFirst = prompt('Какая услуга вам необходима?', 'Услуга 1')
        } else if (i === 1) {
            serviceSecond = prompt('Какая услуга вам необходима?', 'Услуга 2')
        }

        let textFromPrompt = '';

        while (!checkIsNumber(textFromPrompt) || textFromPrompt === null || textFromPrompt.trim() === '') {
            textFromPrompt = prompt('Сколько это будет стоить?')
        }
        sum = sum + Number(textFromPrompt) 

    }

    return sum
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
servicePercentPrices = getServicePercentPrices();
newTitle = getTitle();
rollbackMessage = getRollbackMessage();





console.log('Название проекта:', newTitle);
console.log('Особенности проекта:', screensValue);
console.log('Нужна ли адаптивная вёрстка?:', responsive);
console.log('Услуга 1:', serviceFirst);
console.log('Услуга 2:', serviceSecond);
console.log('Итоговая сумма:', fullPrice);
console.log('Итоговая сумма за вычетом процента подрядчику:', servicePercentPrices);