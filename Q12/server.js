//Write a node program having at least 3 dependent tasks and call using chained promises.
function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("User fetched");
            resolve({ id: 101, name: "Priyanshi" });
        }, 1000);
    });
}

function fetchOrders(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Orders fetched");
            resolve({ ...user, orders: ["Laptop", "Phone"] });
        }, 1000);
    });
}

function generateBill(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Bill generated");
            resolve(`Bill for ${data.name}: ${data.orders.join(", ")}`);
        }, 1000);
    });
}

fetchUser()
    .then(fetchOrders)
    .then(generateBill)
    .then((result) => {
        console.log(result);
    })
    .catch((err) => {
        console.error(err);
    });