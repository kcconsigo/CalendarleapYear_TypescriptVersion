var promptSync = require('prompt-sync')();
/**
 * class LeapYearProgram
 */
var LeapYearProgram = /** @class */ (function () {
    function LeapYearProgram() {
    }
    LeapYearProgram.prototype.isLeapYear = function (year) {
        if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
            return true;
        }
        return false;
    };
    LeapYearProgram.prototype.daysInMonth = function (month, year) {
        var monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if (month === 2 && this.isLeapYear(year)) {
            return 29;
        }
        return monthDays[month - 1];
    };
    return LeapYearProgram;
}());
var program = new LeapYearProgram();
while (true) {
    try {
        var input = promptSync("Enter a year to check if it's a leap year: ");
        var year = parseInt(input, 10);
        var input2 = promptSync("Enter a month of the year: ");
        var month = parseInt(input2, 10);
        if (isNaN(year)) {
            console.log("Please enter a valid number.");
            continue;
        }
        var isLeap = program.isLeapYear(year);
        var mon = program.daysInMonth(month, year);
        console.log("The year ".concat(year, " is ").concat(isLeap ? "a leap year" : "not a leap year", " and has ").concat(mon, " days in the month of ").concat(month, "."));
        if (year === 2020 && month === 2) {
            console.log("\nYou entered: " + year);
            console.log("You entered: " + month);
            console.log("You met the last exact year and month of last data");
            break;
        }
        else {
            console.log("\nIt's not done yet, you still haven't provided yet the exact year and month of last data");
        }
    }
    catch (error) {
        console.log("An error occurred. Please try again.");
    }
}
