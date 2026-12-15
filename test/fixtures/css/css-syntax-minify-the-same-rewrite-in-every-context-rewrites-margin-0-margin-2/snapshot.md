## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,53] colon[53,54] dimension[54,57|54,55|55,57]integer semicolon[57,58] ident[58,69] colon[69,70] dimension[70,73|70,71|71,73]integer right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="media" name[1,6] block[21,75]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,74] block[24,74]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,33] name="margin" name[25,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
      declarations[1]: Declaration[34,57] name="margin-inline-start" name[34,53] value[54,57]
        value: Dimension[54,57] name="px" value=2 integer name[55,57] value[54,55]
      declarations[2]: Declaration[58,73] name="margin-left" name[58,69] value[70,73]
        value: Dimension[70,73] name="px" value=3 integer name[71,73] value[70,71]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
