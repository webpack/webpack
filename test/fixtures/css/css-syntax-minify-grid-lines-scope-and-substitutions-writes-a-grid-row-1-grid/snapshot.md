## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,13] name="grid-row" name[3,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,28] name="grid-row-end" name[14,26] value[27,28]
      value: Number[27,28] value=3 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-row: 1;
  grid-row-end: 3;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-row:1/3}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-row:1/3}
```

## prints {"mode":"copy"}: code

```
.a{grid-row:1;grid-row-end:3}
```
