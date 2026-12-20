## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: QualifiedRule[7,18] block[9,18]
    prelude[0]: Delim[7,8] value="."
    prelude[1]: Ident[8,9] value="a"
    rules: QualifiedRule[10,17] block[12,17]
      prelude[0]: Delim[10,11] value="."
      prelude[1]: Ident[11,12] value="b"
      declarations: Declaration[13,16] name="y" name[13,14] value[15,16]
        value: Number[15,16] value=2 integer value[15,16]
  rules[2]: QualifiedRule[18,29] block[20,29]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="a"
    rules: QualifiedRule[21,28] block[23,28]
      prelude[0]: Delim[21,22] value="."
      prelude[1]: Ident[22,23] value="b"
      declarations: Declaration[24,27] name="y" name[24,25] value[26,27]
        value: Number[26,27] value=2 integer value[26,27]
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
}
.a {
  .b {
    y: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{x:1;.b{y:2}}
```

## prints {"mode":"copy"}: code

```
.a{x:1}.a{.b{y:2}}.a{.b{y:2}}
```
