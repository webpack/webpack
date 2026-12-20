## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] ident[33,37] colon[37,38] ident[38,42] delim[42,43] ident[43,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[21,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,48] block[24,48]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,32] name="gap" name[25,28] value[29,32]
        value: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
      declarations[1]: Declaration[33,47] name="grid" name[33,37] value[38,47]
        value[0]: Ident[38,42] value="auto"
        value[1]: Delim[42,43] value="/"
        value[2]: Ident[43,47] value="auto"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{gap:1px;grid:auto/auto}}
```
