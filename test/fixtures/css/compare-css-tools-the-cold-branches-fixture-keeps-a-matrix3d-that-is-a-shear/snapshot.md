## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,21|12,20] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer comma[26,27] number[27,28]integer comma[28,29] number[29,30]integer comma[30,31] number[31,32]integer comma[32,33] number[33,34]integer comma[34,35] number[35,36]integer comma[36,37] number[37,38]integer comma[38,39] number[39,41]integer comma[41,42] number[42,44]integer comma[44,45] number[45,47]integer comma[47,48] number[48,50]integer comma[50,51] number[51,53]integer comma[53,54] number[54,56]integer comma[56,57] number[57,59]integer right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="transform" name[2,11] value[12,60]
      value: Function[12,60] name="matrix3d" name[12,20]
        value[0]: Number[21,22] value=1 integer value[21,22]
        value[1]: Comma[22,23] value=","
        value[2]: Number[23,24] value=2 integer value[23,24]
        value[3]: Comma[24,25] value=","
        value[4]: Number[25,26] value=3 integer value[25,26]
        value[5]: Comma[26,27] value=","
        value[6]: Number[27,28] value=4 integer value[27,28]
        value[7]: Comma[28,29] value=","
        value[8]: Number[29,30] value=5 integer value[29,30]
        value[9]: Comma[30,31] value=","
        value[10]: Number[31,32] value=6 integer value[31,32]
        value[11]: Comma[32,33] value=","
        value[12]: Number[33,34] value=7 integer value[33,34]
        value[13]: Comma[34,35] value=","
        value[14]: Number[35,36] value=8 integer value[35,36]
        value[15]: Comma[36,37] value=","
        value[16]: Number[37,38] value=9 integer value[37,38]
        value[17]: Comma[38,39] value=","
        value[18]: Number[39,41] value=10 integer value[39,41]
        value[19]: Comma[41,42] value=","
        value[20]: Number[42,44] value=11 integer value[42,44]
        value[21]: Comma[44,45] value=","
        value[22]: Number[45,47] value=12 integer value[45,47]
        value[23]: Comma[47,48] value=","
        value[24]: Number[48,50] value=13 integer value[48,50]
        value[25]: Comma[50,51] value=","
        value[26]: Number[51,53] value=14 integer value[51,53]
        value[27]: Comma[53,54] value=","
        value[28]: Number[54,56] value=15 integer value[54,56]
        value[29]: Comma[56,57] value=","
        value[30]: Number[57,59] value=16 integer value[57,59]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix3d(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16);
}

```

## prints {"mode":"minify"}: code

```
a{transform:matrix3d(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix3d(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16)}
```
