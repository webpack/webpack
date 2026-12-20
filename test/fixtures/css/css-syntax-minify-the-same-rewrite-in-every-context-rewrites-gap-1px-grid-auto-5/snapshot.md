## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] dimension[19,22|19,20|20,22]integer semicolon[22,23] ident[23,27] colon[27,28] ident[28,32] delim[32,33] ident[33,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="layer" name[1,6] block[11,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,38] block[14,38]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,22] name="gap" name[15,18] value[19,22]
        value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      declarations[1]: Declaration[23,37] name="grid" name[23,27] value[28,37]
        value[0]: Ident[28,32] value="auto"
        value[1]: Delim[32,33] value="/"
        value[2]: Ident[33,37] value="auto"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{gap:1px;grid:auto/auto}}
```
