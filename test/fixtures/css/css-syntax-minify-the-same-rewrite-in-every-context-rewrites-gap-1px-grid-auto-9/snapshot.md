## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] dimension[10,13|10,11|11,13]integer semicolon[13,14] ident[14,18] colon[18,19] ident[19,23] delim[23,24] ident[24,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,29] block[5,29]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,13] name="gap" name[6,9] value[10,13]
        value: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
      declarations[1]: Declaration[14,28] name="grid" name[14,18] value[19,28]
        value[0]: Ident[19,23] value="auto"
        value[1]: Delim[23,24] value="/"
        value[2]: Ident[24,28] value="auto"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
.p{.a{gap:1px;grid:auto/auto}}
```
