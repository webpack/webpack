## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer semicolon[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] ident[28,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
    declarations[1]: Declaration[7,10] name="y" name[7,8] value[9,10]
      value: Number[9,10] value=2 integer value[9,10]
  rules[1]: QualifiedRule[11,18] block[13,18]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,13] value="b"
    declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
      value: Ident[16,17] value="d"
  rules[2]: QualifiedRule[18,32] block[20,32]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="a"
    rules: QualifiedRule[21,28] block[23,28]
      prelude[0]: Delim[21,22] value="."
      prelude[1]: Ident[22,23] value="c"
      declarations: Declaration[24,27] name="z" name[24,25] value[26,27]
        value: Number[26,27] value=3 integer value[26,27]
    declarations: Declaration[28,31] name="x" name[28,29] value[30,31]
      value: Number[30,31] value=4 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
  y: 2;
}
.b {
  c: d;
}
.a {
  .c {
    z: 3;
  }
  x: 4;
}

```

## prints {"mode":"minify"}: code

```
.a{y:2}.b{c:d}.a{.c{z:3}x:4}
```

## prints {"mode":"copy"}: code

```
.a{x:1;y:2}.b{c:d}.a{.c{z:3}x:4}
```
