## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[12,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
    rules[1]: QualifiedRule[26,40] block[28,40]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="a"
      declarations: Declaration[29,39] name="color" name[29,34] value[35,39]
        value: Ident[35,39] value="redd"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a {
    color: red;
  }
  .a {
    color: redd;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a{color:red}.a{color:redd}}
```

## prints {"mode":"copy"}: code

```
@media print{.a{color:red}.a{color:redd}}
```
