function bestTeam(player1, player2) {
    // You have to write your code here
    if (typeof player1 !== "object" || typeof player2 !== "object" || player1 === null || player2 === null
    ) {
        return "Invalid";
    }

    const total1 = player1.foul + player1.cardY + player1.cardR;
    const total2 = player2.foul + player2.cardY + player2.cardR;

    if (total1 < total2) {
        return player1.name;
    }
    else if (total2 < total1) {
        return player2.name;
    }
    else {
        return "Tie";
    }
}

// const resut = bestTeam(
//   { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//   { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
// );
//     console.log(resut);