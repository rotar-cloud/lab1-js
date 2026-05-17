'use strict';

alert('Этот код выполнен из внешнего файла!');

console.log('Hello, world!');
console.log('Hello, console!');
console.log('2 + 3 =', 2 + 3);

const userName = 'Artemii';
const birthYear = 2006;
const isStudent = true;

console.log('Имя:', userName);
console.log('Год рождения:', birthYear);
console.log('Студент:', isStudent);

const score = Number(prompt('Введите ваш балл:'));

if (score >= 90) {
  console.log('Отлично!');
} else if (score >= 70) {
  console.log('Хорошо');
} else {
  console.log('Можно лучше!');
}

for (let i = 1; i <= 5; i++) {
  console.log(`Итерация: ${i}`);
}