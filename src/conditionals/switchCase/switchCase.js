const condition = 6;

switch (condition) {
    case 1:
        console.log("condition 1");
        break;

    case 2:
        console.log("condition 2");
        break;

    case 3:
        console.log("condition 3");
        break;

    default: // Runs if none of the cases match. No need for a break; here
        console.log(condition);
}