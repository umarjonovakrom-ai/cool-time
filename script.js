


// let fruit = {
//      fruitName: "Apple",
//      price: 10000,
//      colors: ["green" , "red", "blue"]
// }

// let moshina = [
//     {
//         name: "nexia",
//         price: "2000",
//         year:  "2011"
//     },
//         {
//         name: "nexia",
//         price: "2000",
//         year:  "2011"
//     },

//         {
//         name: "nexia",
//         price: "2000",
//         year:  "2011"
//     },

//         {
//         name: "nexia",
//         price: "2000",
//         year:  "2011"
//     }


// ]

// console.log('$')

// let moshina = ["Matiz", "nexsiya",  "Malibu", "Damaz"];
// let sonlar = [1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40];
// console.log(sonlar)
// console.log(moshina)
// console.log(fruit["fruitName"])

// console.log(moshina[2].slice(2,3));
// console.log(moshina[2][2]);

// moshina.push("shalanda")

// moshina.pop()

// console.log(moshina.lenght)

// moshina.shift()

// moshina.unshift("matizcha")
// console.log(moshina)


// console.log(sonlar[4])

// console.log(sonlar.length)

// console.log(sonlar[sonlar.length - 1])




// let mevalar = ["Shaftoli" , "banan" , "lagan", "oytovoq"]

// console.log(mevalar)
// alert("Boshlanishida Arriyning uzunligi:4")
// confirm("sizning arrayningizdan malumotlarni olib olibtashlamoxchimisiz")

// if (goo === true){
//     mevalar.pop
//     console.log(mevalar)
//     alert("Arriyning uzunliugi:3")
// }

// else{
//     console.log(mevalar)
//     alert("arriyning uzunligi" +  mevalar.length)
// }



let menu = [
  { name: "Burger", price: 35000 },
  { name: "Pitsa", price: 60000 },
  { name: "Lavash", price: 30000 },
];

console.log("===== RESTORAN MENYUSI =====");
console.log(menu);
console.log("Jami taomlar: " + menu.length);

let akrom = confirm("Mennnyuga yangi taom qoshmoqchimisiz?");
if (akrom) {
  let name = prompt("Taom nomini kiriting:");
  let price = Number(prompt("Taom narxini kiriting:"));
  menu.push({ name: name, price: price });
  alert("Yangi taom qo'shildi!");
}

let block = confirm("Birinchi taomni ochirmoqchimisiz?");
if (block) {
  menu.shift();
  alert("Burger menyudan o'chirildi!");
} else {
  alert("Burgerni o'chirish bekor qilindi!");
}

let suu = confirm("Menyu boshiga osh qoshmoqchimisiz?");
if (suu) {
  menu.unshift({ name: "Osh", price: 25000 });
  alert("Osh menyu boshiga qo'shildi!");
}

let doorss = confirm("Oxirgi taomni ochirmoqchimisiz?");
if (doorss) {
  menu.pop();
  alert("Oxirgi taom o'chirildi!");
} else {
  alert("O'chirish bekor qilindi!");
}

console.log("===== YAKUNIY RESTORAN MENYUSI =====");
console.log(menu);