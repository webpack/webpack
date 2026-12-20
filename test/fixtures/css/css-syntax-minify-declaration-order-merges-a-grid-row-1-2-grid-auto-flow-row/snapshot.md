## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer semicolon[14,15] ident[15,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,45] colon[45,46] number[46,47]integer delim[47,48] number[48,49]integer right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=2 integer value[13,14]
    declarations[1]: Declaration[15,33] name="grid-auto-flow" name[15,29] value[30,33]
      value: Ident[30,33] value="row"
    declarations[2]: Declaration[34,49] name="grid-column" name[34,45] value[46,49]
      value[0]: Number[46,47] value=3 integer value[46,47]
      value[1]: Delim[47,48] value="/"
      value[2]: Number[48,49] value=4 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/2;
  grid-auto-flow: row;
  grid-column: 3/4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/3/2/4;grid-auto-flow:row}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{grid-area:1/3/2/4;grid-auto-flow:row}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/2;grid-auto-flow:row;grid-column:3/4}
```
