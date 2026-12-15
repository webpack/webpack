## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,20] colon[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] ident[25,29] colon[29,30] ident[30,34] delim[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="scope" name[1,6] block[13,41]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,40] block[16,40]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,24] name="gap" name[17,20] value[21,24]
        value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
      declarations[1]: Declaration[25,39] name="grid" name[25,29] value[30,39]
        value[0]: Ident[30,34] value="auto"
        value[1]: Delim[34,35] value="/"
        value[2]: Ident[35,39] value="auto"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{gap:1px;grid:auto/auto}}
```
