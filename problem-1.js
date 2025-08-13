function totalFine(fare) {
    // Input validation
    if (typeof fare !== "number" || fare <= 0
    ) {
        return "Invalid";
    }

    const charge = fare * 0.2;
    const serviceCharge = 30;
    const total = fare + charge + serviceCharge;
    return total;
}

// const result = totalFine(200);
// console.log(result);