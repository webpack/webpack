## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] ident[13,14] semicolon[14,15] ident[15,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,14] name="grid-area" name[3,12] value[13,14]
      value: Ident[13,14] value="a"
    declarations[1]: Declaration[15,29] name="grid-row-end" name[15,27] value[28,29]
      value: Ident[28,29] value="a"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: a;
  grid-row-end: a;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:a}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-area:a}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:a;grid-row-end:a}
```
