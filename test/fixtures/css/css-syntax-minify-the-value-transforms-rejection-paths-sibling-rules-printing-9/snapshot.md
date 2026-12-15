## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: QualifiedRule[7,14] block[9,14]
    prelude[0]: Delim[7,8] value="."
    prelude[1]: Ident[8,9] value="b"
    declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
      value: Number[12,13] value=9 integer value[12,13]
  rules[2]: QualifiedRule[14,21] block[16,21]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="c"
    declarations: Declaration[17,20] name="x" name[17,18] value[19,20]
      value: Number[19,20] value=9 integer value[19,20]
  rules[3]: QualifiedRule[21,28] block[23,28]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="c"
    declarations: Declaration[24,27] name="x" name[24,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
  rules[4]: QualifiedRule[28,35] block[30,35]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="b"
    declarations: Declaration[31,34] name="x" name[31,32] value[33,34]
      value: Number[33,34] value=1 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
.b {
  x: 9;
}
.c {
  x: 9;
}
.c {
  x: 1;
}
.b {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a,.b,.c{x:1}
```

## prints {"mode":"copy"}: code

```
.a{x:1}.b{x:9}.c{x:9}.c{x:1}.b{x:1}
```
