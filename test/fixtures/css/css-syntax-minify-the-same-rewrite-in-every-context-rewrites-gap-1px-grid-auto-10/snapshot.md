## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] ident[19,23] colon[23,24] ident[24,28] delim[28,29] ident[29,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,34] block[10,34]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,18] name="gap" name[11,14] value[15,18]
        value: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
      declarations[1]: Declaration[19,33] name="grid" name[19,23] value[24,33]
        value[0]: Ident[24,28] value="auto"
        value[1]: Delim[28,29] value="/"
        value[2]: Ident[29,33] value="auto"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    gap: 1px;
    grid: auto/auto;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{gap:1px;grid:auto/auto}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{gap:1px;grid:auto/auto}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{gap:1px;grid:auto/auto}}
```
