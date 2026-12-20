## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer semicolon[14,15] ident[15,24] colon[24,25] ident[25,26] semicolon[26,27] ident[27,38] colon[38,39] number[39,40]integer delim[40,41] number[41,42]integer right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=2 integer value[13,14]
    declarations[1]: Declaration[15,26] name="grid-area" name[15,24] value[25,26]
      value: Ident[25,26] value="x"
    declarations[2]: Declaration[27,42] name="grid-column" name[27,38] value[39,42]
      value[0]: Number[39,40] value=3 integer value[39,40]
      value[1]: Delim[40,41] value="/"
      value[2]: Number[41,42] value=4 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/2;
  grid-area: x;
  grid-column: 3/4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2;grid-area:x;grid-column:3/4}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/2;grid-area:x;grid-column:3/4}
```
