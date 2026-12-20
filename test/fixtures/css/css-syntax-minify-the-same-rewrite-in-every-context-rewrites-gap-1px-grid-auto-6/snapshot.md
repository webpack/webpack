## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] ident[26,30] colon[30,31] ident[31,35] delim[35,36] ident[36,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="scope" name[1,6] block[14,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,41] block[17,41]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,25] name="gap" name[18,21] value[22,25]
        value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
      declarations[1]: Declaration[26,40] name="grid" name[26,30] value[31,40]
        value[0]: Ident[31,35] value="auto"
        value[1]: Delim[35,36] value="/"
        value[2]: Ident[36,40] value="auto"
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
@scope (.card){.a{gap:1px;grid:auto/auto}}
```
