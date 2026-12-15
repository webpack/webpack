## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] ident[17,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: QualifiedRule[7,21] block[9,21]
    prelude[0]: Delim[7,8] value="."
    prelude[1]: Ident[8,9] value="a"
    rules: QualifiedRule[10,17] block[12,17]
      prelude[0]: Delim[10,11] value="."
      prelude[1]: Ident[11,12] value="b"
      declarations: Declaration[13,16] name="y" name[13,14] value[15,16]
        value: Number[15,16] value=2 integer value[15,16]
    declarations: Declaration[17,20] name="z" name[17,18] value[19,20]
      value: Number[19,20] value=3 integer value[19,20]
  rules[2]: QualifiedRule[21,35] block[23,35]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="a"
    rules: QualifiedRule[24,31] block[26,31]
      prelude[0]: Delim[24,25] value="."
      prelude[1]: Ident[25,26] value="b"
      declarations: Declaration[27,30] name="y" name[27,28] value[29,30]
        value: Number[29,30] value=2 integer value[29,30]
    declarations: Declaration[31,34] name="w" name[31,32] value[33,34]
      value: Number[33,34] value=4 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
.a {
  .b {
    y: 2;
  }
  z: 3;
}
.a {
  .b {
    y: 2;
  }
  w: 4;
}

```

## prints {"mode":"minify"}: code

```
.a{x:1;z:3;.b{y:2}w:4}
```

## prints {"mode":"copy"}: code

```
.a{x:1}.a{.b{y:2}z:3}.a{.b{y:2}w:4}
```
