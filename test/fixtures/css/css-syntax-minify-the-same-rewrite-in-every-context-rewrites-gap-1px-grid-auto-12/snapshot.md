## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,19] colon[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] ident[24,28] colon[28,29] ident[29,33] delim[33,34] ident[34,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="keyframes" name[1,10] block[12,40]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,39] block[15,39]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,23] name="gap" name[16,19] value[20,23]
        value: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
      declarations[1]: Declaration[24,38] name="grid" name[24,28] value[29,38]
        value[0]: Ident[29,33] value="auto"
        value[1]: Delim[33,34] value="/"
        value[2]: Ident[34,38] value="auto"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{gap:1px;grid:auto/auto}}
```
