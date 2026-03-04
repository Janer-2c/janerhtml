function computeMainCourse() {

    let silogQty = parseInt(document.getElementById("Silog").value) || 0;
    let baconQty = parseInt(document.getElementById("Bacon").value) || 0;
    let pancakeQty = parseInt(document.getElementById("Pancake").value) || 0;

    let silog = 120 * silogQty;
    let bacon = 150 * baconQty;
    let pancake = 200 * pancakeQty;

    let total = silog + bacon + pancake;

    document.getElementById("totalMain").innerText = "₱" + total.toFixed(2);

    let age = parseInt(document.getElementById("age").value) || 0;

    let discount = 0;

    // Apply 12% discount for senior (60+)
    if (age >= 60) {
        discount = total * 0.12;
    }

    document.getElementById("discount").innerText = "₱" + discount.toFixed(2);

    let finalTotal = total - discount;

    document.getElementById("finalTotal").innerText = "₱" + finalTotal.toFixed(2);

}

function computedrinks() {
   

    let LattesQty = parseInt(document.getElementById("Lattes").value) || 0;
    let CappuccinosQty = parseInt(document.getElementById("Cappuccinos").value) || 0;
    let AmericanosQty = parseInt(document.getElementById("Americanos").value) || 0;

    let Lattes = 200 * LattesQty;
    let Cappuccinos = 220 * CappuccinosQty;
    let Americanos = 180 * AmericanosQty;

    let total = Lattes + Cappuccinos + Americanos;

    document.getElementById("totalMain").innerText = "₱" + total.toFixed(2);

    let age = parseInt(document.getElementById("age").value) || 0;

    let discount = 0;

    // Apply 12% discount for senior (60+)
    if (age >= 60) {
        discount = total * 0.12;
    }

    document.getElementById("discount").innerText = "₱" + discount.toFixed(2);

    let finalTotal = total - discount;

    document.getElementById("finalTotal").innerText = "₱" + finalTotal.toFixed(2);

    document.getElementById("totalMain")
    document.getElementById("discount")
    document.getElementById("finalTotal")

}
