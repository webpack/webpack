## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] ident[33,37] colon[37,38] ident[38,42] delim[42,43] ident[43,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,48] name="media" name[4,9] block[24,48]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,32] name="gap" name[25,28] value[29,32]
        value: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
      declarations[1]: Declaration[33,47] name="grid" name[33,37] value[38,47]
        value[0]: Ident[38,42] value="auto"
        value[1]: Delim[42,43] value="/"
        value[2]: Ident[43,47] value="auto"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){gap:1px;grid:auto/auto}}
```
