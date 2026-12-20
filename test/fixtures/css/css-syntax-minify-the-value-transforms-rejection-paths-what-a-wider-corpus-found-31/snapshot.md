## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,35] colon[35,36] number[36,37]integer semicolon[37,38] ident[38,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] at-keyword[54,60|55,60] whitespace[60,61] ident[61,62] left-curly-bracket[62,63] delim[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] ident[72,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,45] name="media" name[24,29] block[31,45]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="x"
    declarations[0]: Declaration[32,37] name="top" name[32,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
    declarations[1]: Declaration[38,44] name="left" name[38,42] value[43,44]
      value: Number[43,44] value=0 integer value[43,44]
  rules[2]: QualifiedRule[45,54] block[47,54]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,47] value="b"
    declarations: Declaration[48,53] name="top" name[48,51] value[52,53]
      value: Number[52,53] value=0 integer value[52,53]
  rules[3]: AtRule[54,77] name="media" name[55,60] block[62,77]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Ident[61,62] value="x"
    rules: QualifiedRule[63,76] block[65,76]
      prelude[0]: Delim[63,64] value="."
      prelude[1]: Ident[64,65] value="a"
      declarations: Declaration[66,75] name="color" name[66,71] value[72,75]
        value: Ident[72,75] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    color: red;
  }
}
@media x {
  top: 0;
  left: 0;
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
@media x{top:0;left:0}.b{top:0}@media x{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}@media x{top:0;left:0}.b{top:0}@media x{.a{color:red}}
```
