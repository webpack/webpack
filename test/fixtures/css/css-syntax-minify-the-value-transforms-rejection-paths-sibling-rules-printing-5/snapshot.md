## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,10] block[5,10]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="b"
      declarations: Declaration[6,9] name="y" name[6,7] value[8,9]
        value: Number[8,9] value=2 integer value[8,9]
    declarations: Declaration[10,13] name="z" name[10,11] value[12,13]
      value: Number[12,13] value=3 integer value[12,13]
  rules[1]: QualifiedRule[14,28] block[16,28]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="a"
    rules: QualifiedRule[17,24] block[19,24]
      prelude[0]: Delim[17,18] value="."
      prelude[1]: Ident[18,19] value="b"
      declarations: Declaration[20,23] name="y" name[20,21] value[22,23]
        value: Number[22,23] value=2 integer value[22,23]
    declarations: Declaration[24,27] name="w" name[24,25] value[26,27]
      value: Number[26,27] value=4 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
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
.a{z:3;.b{y:2}w:4}
```

## prints {"mode":"copy"}: code

```
.a{.b{y:2}z:3}.a{.b{y:2}w:4}
```
