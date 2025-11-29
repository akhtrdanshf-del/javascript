let totalPrice = 150000; // مثال: مبلغ خرید مشتری
let shippingCost;

if (totalPrice < 100000) {
    // حالت اول: کمتر از 100 هزار
    shippingCost = 20000;
} else if (totalPrice >= 100000 && totalPrice <= 200000) {
    // حالت دوم: بین 100 تا 200 هزار (شامل خود 100 و 200)
    shippingCost = 10000;
} else {
    // حالت سوم: بیشتر از 200 هزار
    shippingCost = 0;
}

console.log("هزینه ارسال: " + shippingCost);