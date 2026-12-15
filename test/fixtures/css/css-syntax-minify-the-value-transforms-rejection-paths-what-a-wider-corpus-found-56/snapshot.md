## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] at-keyword[32,42|33,42] left-curly-bracket[42,43] ident[43,54] colon[54,55] ident[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] delim[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,64] colon[64,65] number[65,66]integer right-curly-bracket[66,67] at-keyword[67,73|68,73] whitespace[73,74] ident[74,75] left-curly-bracket[75,76] delim[76,77] ident[77,78] left-curly-bracket[78,79] ident[79,84] colon[84,85] ident[85,88] right-curly-bracket[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,58] name="media" name[24,29] block[31,58]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="x"
    rules: AtRule[32,57] name="font-face" name[33,42] block[42,57]
      declarations: Declaration[43,56] name="font-family" name[43,54] value[55,56]
        value: Ident[55,56] value="x"
  rules[2]: QualifiedRule[58,67] block[60,67]
    prelude[0]: Delim[58,59] value="."
    prelude[1]: Ident[59,60] value="b"
    declarations: Declaration[61,66] name="top" name[61,64] value[65,66]
      value: Number[65,66] value=0 integer value[65,66]
  rules[3]: AtRule[67,90] name="media" name[68,73] block[75,90]
    prelude[0]: Whitespace[73,74] value=" "
    prelude[1]: Ident[74,75] value="x"
    rules: QualifiedRule[76,89] block[78,89]
      prelude[0]: Delim[76,77] value="."
      prelude[1]: Ident[77,78] value="a"
      declarations: Declaration[79,88] name="color" name[79,84] value[85,88]
        value: Ident[85,88] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    color: red;
  }
}
@media x {
  @font-face {
    font-family: x;
  }
}
.b {
  top: 0;
}
@media x {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{@font-face{font-family:x}}.b{top:0}@media x{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}@media x{@font-face{font-family:x}}.b{top:0}@media x{.a{color:red}}
```
