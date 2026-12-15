## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,40] left-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[12,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: AtRule[27,55] name="media" name[28,33] block[40,55]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,40] value="screen"
    rules: QualifiedRule[41,54] block[43,54]
      prelude[0]: Delim[41,42] value="."
      prelude[1]: Ident[42,43] value="a"
      declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
        value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a {
    color: red;
  }
}
@media screen {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a{color:red}}@media screen{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{.a{color:red}}@media screen{.a{color:red}}
```
