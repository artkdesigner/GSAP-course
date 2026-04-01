let screenPrice = '10000';
let percentage = '10';

let titleProject = prompt('Название проекта');
console.log('Название проекта:', titleProject);

let screensValue = prompt('шаблонные, с уникальным дизайном, с анимациями');
console.log('Особенности проекта:', screensValue);

let responsive = prompt('Нужна ли адаптивная вёрстка?');
console.log('Нужна ли адаптивная вёрстка?:', responsive);

let serviceFirst = prompt('Какая услуга вам необходима?');
console.log('Какая услуга вам необходима?:', serviceFirst);
let serviceFirstPrice = +prompt('Сколько это будет стоить?');
console.log('Стоимость первой услуги:', serviceFirstPrice);

let serviceSecond = prompt('Какая ещё услуга нужна?');
console.log('Какая ещё услуга нужна?:', serviceSecond);
let serviceSecondPrice = +prompt('Сколько это будет стоить?');
console.log('Стоимость второй услуги:', serviceSecondPrice, 'Стоимость услуги');

let fullPrice = +screenPrice + serviceFirstPrice + serviceSecondPrice;
console.log('Итоговая сумма:', fullPrice);

let percentageResult = +(fullPrice * (percentage / 100));
console.log('Процент подрядчику:', percentageResult);

let servicePercentPrice = fullPrice - percentageResult;
console.log('Итоговая сумма за вычетом процента подрядчику:', servicePercentPrice);

if(fullPrice >= 50000) {
    console.log('Делаем скидку 10%');
} else if (fullPrice >= 20000 && fullPrice < 50000) {
    console.log('Делаем скидку 5%');
} else if (fullPrice < 20000 && fullPrice > 0) {
    console.log('Никакой скидки!');
} else if (fullPrice === 0) {
    console.log('Тогда бесплатно!');
}