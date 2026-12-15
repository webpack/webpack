## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,49] left-curly-bracket[49,50] delim[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[12,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: QualifiedRule[27,37] block[29,37]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="q"
    declarations: Declaration[30,36] name="left" name[30,34] value[35,36]
      value: Number[35,36] value=0 integer value[35,36]
  rules[2]: AtRule[37,64] name="media" name[38,43] block[49,64]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Ident[44,49] value="print"
    rules: QualifiedRule[50,63] block[52,63]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,52] value="a"
      declarations: Declaration[53,62] name="color" name[53,58] value[59,62]
        value: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .b {
    color: red;
  }
}
.q {
  left: 0;
}
@media print {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.b{color:red}}.q{left:0}@media print{.a{color:red}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media print{.a,.b{color:red}}.q{left:0}
```

## prints {"mode":"copy"}: code

```
@media print{.b{color:red}}.q{left:0}@media print{.a{color:red}}
```
