## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,41] colon[41,42] dimension[42,45|42,43|43,45]integer right-curly-bracket[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] delim[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] at-keyword[57,63|58,63] whitespace[63,64] ident[64,65] left-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,48] name="media" name[24,29] block[31,48]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="x"
    rules: QualifiedRule[32,47] block[34,47]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,34] value="c"
      rules: QualifiedRule[35,46] block[37,46]
        prelude[0]: Delim[35,36] value="."
        prelude[1]: Ident[36,37] value="d"
        declarations: Declaration[38,45] name="top" name[38,41] value[42,45]
          value: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
  rules[2]: QualifiedRule[48,57] block[50,57]
    prelude[0]: Delim[48,49] value="."
    prelude[1]: Ident[49,50] value="b"
    declarations: Declaration[51,56] name="top" name[51,54] value[55,56]
      value: Number[55,56] value=0 integer value[55,56]
  rules[3]: AtRule[57,80] name="media" name[58,63] block[65,80]
    prelude[0]: Whitespace[63,64] value=" "
    prelude[1]: Ident[64,65] value="x"
    rules: QualifiedRule[66,79] block[68,79]
      prelude[0]: Delim[66,67] value="."
      prelude[1]: Ident[67,68] value="a"
      declarations: Declaration[69,78] name="color" name[69,74] value[75,78]
        value: Ident[75,78] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    color: red;
  }
}
@media x {
  .c {
    .d {
      top: 1px;
    }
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
@media x{.c{.d{top:1px}}}.b{top:0}@media x{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}@media x{.c{.d{top:1px}}}.b{top:0}@media x{.a{color:red}}
```
