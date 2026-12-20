## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer semicolon[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] right-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer semicolon[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="q" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
    rules: QualifiedRule[7,14] block[9,14]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,9] value="b"
      declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
        value: Number[12,13] value=1 integer value[12,13]
  rules[1]: QualifiedRule[15,22] block[17,22]
    prelude[0]: Delim[15,16] value="."
    prelude[1]: Ident[16,17] value="z"
    declarations: Declaration[18,21] name="y" name[18,19] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
  rules[2]: QualifiedRule[22,37] block[24,37]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="a"
    declarations: Declaration[25,28] name="w" name[25,26] value[27,28]
      value: Number[27,28] value=2 integer value[27,28]
    rules: QualifiedRule[29,36] block[31,36]
      prelude[0]: Delim[29,30] value="."
      prelude[1]: Ident[30,31] value="b"
      declarations: Declaration[32,35] name="x" name[32,33] value[34,35]
        value: Number[34,35] value=1 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
.a {
  q: 1;
  .b {
    x: 1;
  }
}
.z {
  y: 1;
}
.a {
  w: 2;
  .b {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{q:1}.z{y:1}.a{w:2;.b{x:1}}
```

## prints {"mode":"copy"}: code

```
.a{q:1;.b{x:1}}.z{y:1}.a{w:2;.b{x:1}}
```
