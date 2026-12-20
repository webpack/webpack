## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,19|10,19] left-curly-bracket[19,20] ident[20,31] colon[31,32] ident[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] at-keyword[44,50|45,50] whitespace[50,51] ident[51,52] left-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: AtRule[0,35] name="media" name[1,6] block[8,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: AtRule[9,34] name="font-face" name[10,19] block[19,34]
      declarations: Declaration[20,33] name="font-family" name[20,31] value[32,33]
        value: Ident[32,33] value="x"
  rules[1]: QualifiedRule[35,44] block[37,44]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="b"
    declarations: Declaration[38,43] name="top" name[38,41] value[42,43]
      value: Number[42,43] value=0 integer value[42,43]
  rules[2]: AtRule[44,67] name="media" name[45,50] block[52,67]
    prelude[0]: Whitespace[50,51] value=" "
    prelude[1]: Ident[51,52] value="x"
    rules: QualifiedRule[53,66] block[55,66]
      prelude[0]: Delim[53,54] value="."
      prelude[1]: Ident[54,55] value="a"
      declarations: Declaration[56,65] name="color" name[56,61] value[62,65]
        value: Ident[62,65] value="red"
```

## prints {"mode":"beautify"}: code

```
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
@media x{@font-face{font-family:x}}.b{top:0}@media x{.a{color:red}}
```
