## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,12] delim[12,13] ident[13,17] semicolon[17,18] ident[18,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="grid-row" name[2,10] value[11,17]
      value[0]: Ident[11,12] value="é"
      value[1]: Delim[12,13] value="/"
      value[2]: Ident[13,17] value="auto"
    declarations[1]: Declaration[18,31] name="grid-column" name[18,29] value[30,31]
      value: Number[30,31] value=1 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: é/auto;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:é/1/auto}
```

## prints {"mode":"copy"}: code

```
a{grid-row:é/auto;grid-column:1}
```
