export var first = 1;
export var second = first + 1;
export const third = second + 1;
export const fourth = [third];
/*! kept */
export const fifth = 5;
export const { sixth } = { sixth: 6 };
export let sharedOne = 1;
export let sharedTwo = 2;
export let mutable = 7;
mutable++;
console.log(first, second, third, fourth, fifth, sixth, sharedOne, sharedTwo, mutable);
