## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,21|12,20] number[21,23]integer comma[23,24] number[24,26]integer comma[26,27] number[27,28]integer comma[28,29] number[29,30]integer comma[30,31] number[31,33]integer comma[33,34] number[34,36]integer comma[36,37] number[37,38]integer comma[38,39] number[39,40]integer comma[40,41] number[41,42]integer comma[42,43] number[43,44]integer comma[44,45] number[45,46]integer comma[46,47] number[47,48]integer comma[48,49] number[49,51]integer comma[51,52] number[52,54]integer comma[54,55] number[55,56]integer comma[56,57] number[57,58]integer right-parenthesis[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,59] name="transform" name[2,11] value[12,59]
      value: Function[12,59] name="matrix3d" name[12,20]
        value[0]: Number[21,23] value=20 integer value[21,23]
        value[1]: Comma[23,24] value=","
        value[2]: Number[24,26] value=20 integer value[24,26]
        value[3]: Comma[26,27] value=","
        value[4]: Number[27,28] value=0 integer value[27,28]
        value[5]: Comma[28,29] value=","
        value[6]: Number[29,30] value=0 integer value[29,30]
        value[7]: Comma[30,31] value=","
        value[8]: Number[31,33] value=40 integer value[31,33]
        value[9]: Comma[33,34] value=","
        value[10]: Number[34,36] value=40 integer value[34,36]
        value[11]: Comma[36,37] value=","
        value[12]: Number[37,38] value=0 integer value[37,38]
        value[13]: Comma[38,39] value=","
        value[14]: Number[39,40] value=0 integer value[39,40]
        value[15]: Comma[40,41] value=","
        value[16]: Number[41,42] value=0 integer value[41,42]
        value[17]: Comma[42,43] value=","
        value[18]: Number[43,44] value=0 integer value[43,44]
        value[19]: Comma[44,45] value=","
        value[20]: Number[45,46] value=1 integer value[45,46]
        value[21]: Comma[46,47] value=","
        value[22]: Number[47,48] value=5 integer value[47,48]
        value[23]: Comma[48,49] value=","
        value[24]: Number[49,51] value=80 integer value[49,51]
        value[25]: Comma[51,52] value=","
        value[26]: Number[52,54] value=80 integer value[52,54]
        value[27]: Comma[54,55] value=","
        value[28]: Number[55,56] value=0 integer value[55,56]
        value[29]: Comma[56,57] value=","
        value[30]: Number[57,58] value=1 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix3d(20, 20, 0, 0, 40, 40, 0, 0, 0, 0, 1, 5, 80, 80, 0, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:matrix3d(20,20,0,0,40,40,0,0,0,0,1,5,80,80,0,1)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix3d(20,20,0,0,40,40,0,0,0,0,1,5,80,80,0,1)}
```
