## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] ident[36,40] colon[40,41] ident[41,45] delim[45,46] ident[46,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="supports" name[1,9] block[24,52]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,51] block[27,51]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,35] name="gap" name[28,31] value[32,35]
        value: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
      declarations[1]: Declaration[36,50] name="grid" name[36,40] value[41,50]
        value[0]: Ident[41,45] value="auto"
        value[1]: Delim[45,46] value="/"
        value[2]: Ident[46,50] value="auto"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{gap:1px;grid:auto/auto}}
```
