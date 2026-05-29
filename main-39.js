// Задача 1.
// Создайте объект person с несколькими свойствами, содержащими информацию о вас. Затем выведите значения этих свойств в консоль.

// Задача 2.
// Создайте функцию isEmpty, которая проверяет является ли переданный объект пустым. Если объект пуст - верните true, в противном случае false.

// Задача 3.
// Создайте объект task с несколькими свойствами: title, description, isCompleted.
// Напишите функцию cloneAndModify(object, modifications), которая с помощью оператора spread создает копию объекта и применяет изменения из объекта modifications.
// Затем с помощью цикла for in выведите все свойства полученного объекта.

// Задача 4.
// Создайте функцию callAllMethods, которая принимает объект и вызывает все его методы.

// Пример использования:
// const myObject = {
//     method1() {
//         console.log('Метод 1 вызван');
//     },
//     method2() {
//         console.log('Метод 2 вызван');
//     },
//     property: 'Это не метод'
// };
// callAllMethods(myObject);

/* ========================================= */

const person = {
    firstName: 'Богдан',
    age: 17,
    city: 'Санкт-Петербург',
    occupation: 'Разработчик'
};
console.log(person.firstName);
console.log(person.age);
console.log(person.city);
console.log(person.occupation);

/* ================================================ */

function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}
console.log(isEmpty({})); 
console.log(isEmpty({ name: 'Богдан' })); 

/* ================================================ */

const task = {
    title: 'Выучить JavaScript',
    description: 'Пройти тему объектов и циклов',
    isCompleted: false
};
function cloneAndModify(object, modifications) {
    return { ...object, ...modifications };
}
const updatedTask = cloneAndModify(task, { isCompleted: true, priority: 'high' });
for (let key in updatedTask) {
    console.log(`${key}: ${updatedTask[key]}`);
}

/* =============================================== */

function callAllMethods(obj) {
    for (let key in obj) {
        if (typeof obj[key] === 'function') {
            obj[key](); 
        }
    }
}
const myObject = {
    method1() {
        console.log('Метод 1 вызван');
    },
    method2() {
        console.log('Метод 2 вызван');
    },
    property: 'Это не метод'
};
callAllMethods(myObject);