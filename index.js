// Завдання 1
const user = {
    premium: true,
    hobby: "ride a bike",
}
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;
const res = Object.keys(user);
for (const elem of res) {
    console.log(`${elem}: ${user[elem]}`);
    
}

// Завдання 2
const player = {
    name: "Pasha",
    age: 14,
}
const countProps = (obj) => {
    const allProps = Object.entries(player).length;
    console.log(allProps);
};
countProps(player);

// Завдання 3
const workers = {
    nazar: 100,
    elesey: 50,
};

const entries = Object.entries(workers);

const findBestEmployee = (employees) => {
    let total = 0;
    let totalName = "";

    for (const elem of entries) {
        const name = elem[0];   
        const tasks = elem[1];  

        if (total < tasks) {    
            total = tasks;
            totalName = name;
        }
    }

    return `${totalName}: ${total}`;
};

console.log(findBestEmployee(workers)); 



// Завдання 4
const salary = {
    nazar: 1500,
    elesey: 2000,
}

function countTotalSalary(employees) {
    let total = 0;
    const allValues = Object.values(employees)

    
for (const item of allValues) {
    total+=item
    }
    return total

}
console.log(countTotalSalary(salary));

// Завдання 5
const list = [
  { product: "phone", price: 1500, },
  { product: "pc", price: 3000, },
];

const getAllPropValues = (arr, prop) => {
    let res = [];
    for (const elem of arr) {
        if (elem[prop] !== undefined) {
            res.push(elem[prop])
        }
    }
    return res;
}

console.log(getAllPropValues(list, "product"));
console.log(getAllPropValues(list, "price"));

// Завдання 6

const products = [
    { name: "phone", price: 1500, quantity: 1,},
    { name: "pc", price: 3000, quantity: 2,}
];

const calculateTotalPrice = (allProducts, productName) => {
    let total = 0;
    for (const elem of allProducts) {
        if (elem.name === productName) {
            total = elem.price * elem.quantity;
        }
    }
    return total;
}
console.log(calculateTotalPrice(products, "pc"));
console.log(calculateTotalPrice(products, "phone"));