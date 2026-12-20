## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer semicolon[9,10] ident[10,14] colon[14,15] ident[15,19] delim[19,20] ident[20,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="gap" name[2,5] value[6,9]
      value: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
    declarations[1]: Declaration[10,24] name="grid" name[10,14] value[15,24]
      value[0]: Ident[15,19] value="auto"
      value[1]: Delim[19,20] value="/"
      value[2]: Ident[20,24] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  gap: 1px;
  grid: auto/auto;
}

```

## prints {"mode":"minify"}: code

```
a{gap:1px;grid:auto/auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{gap:1px;grid:auto/auto}
```

## prints {"mode":"copy"}: code

```
a{gap:1px;grid:auto/auto}
```
