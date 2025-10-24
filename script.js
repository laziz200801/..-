
let fruits = ["Olma", "Banan", "Gilos", "Shaftoli"];
console.log(fruits);


alert("Boshlanishida Arrayning uzunligi: " + fruits.length);

let confirmDelete = confirm("Sizning arrayingizdan ma'lumotlarni olib tashlamoqchimiz");


if (confirmDelete) {
  
    fruits.pop();
    fruits.pop();
    alert("Arrayning uzunligi: " + fruits.length);
} else {
    alert("Hech narsa o‘chirilmagan. Array uzunligi: " + fruits.length);
}


console.log(fruits);