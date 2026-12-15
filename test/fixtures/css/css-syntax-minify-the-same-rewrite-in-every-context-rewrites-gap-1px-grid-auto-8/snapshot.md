## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] ident[27,31] colon[31,32] ident[32,36] delim[36,37] ident[37,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="starting-style" name[1,15] block[15,43]
    rules: QualifiedRule[16,42] block[18,42]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,26] name="gap" name[19,22] value[23,26]
        value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      declarations[1]: Declaration[27,41] name="grid" name[27,31] value[32,41]
        value[0]: Ident[32,36] value="auto"
        value[1]: Delim[36,37] value="/"
        value[2]: Ident[37,41] value="auto"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{gap:1px;grid:auto/auto}}
```
