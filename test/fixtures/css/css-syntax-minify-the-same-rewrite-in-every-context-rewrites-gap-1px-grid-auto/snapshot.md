## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer semicolon[10,11] ident[11,15] colon[15,16] ident[16,20] delim[20,21] ident[21,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,10] name="gap" name[3,6] value[7,10]
      value: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
    declarations[1]: Declaration[11,25] name="grid" name[11,15] value[16,25]
      value[0]: Ident[16,20] value="auto"
      value[1]: Delim[20,21] value="/"
      value[2]: Ident[21,25] value="auto"
```

## prints {"mode":"beautify"}: code

```
.a {
  gap: 1px;
  grid: auto/auto;
}

```

## prints {"mode":"minify"}: code

```
.a{gap:1px;grid:auto/auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{gap:1px;grid:auto/auto}
```

## prints {"mode":"copy"}: code

```
.a{gap:1px;grid:auto/auto}
```
