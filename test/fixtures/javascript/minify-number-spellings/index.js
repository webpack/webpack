const table = [0x428A2F98, 0XD728AE22, 0xffffffff, 0xABCDEF012345];
const small = [0xFF, 0X10, 0b1111, 0o17, 0xFFFFFFFFFFFFFF];
const separated = [0xAB_CD_EF_01_23_45, 1_000_000];
console.log(table.join(), small.join(), separated.join());
