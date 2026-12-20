## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,37] colon[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] ident[42,46] colon[46,47] ident[47,51] delim[51,52] ident[52,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="container" name[1,10] block[30,58]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,57] block[33,57]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,41] name="gap" name[34,37] value[38,41]
        value: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
      declarations[1]: Declaration[42,56] name="grid" name[42,46] value[47,56]
        value[0]: Ident[47,51] value="auto"
        value[1]: Delim[51,52] value="/"
        value[2]: Ident[52,56] value="auto"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{gap:1px;grid:auto/auto}}
```
