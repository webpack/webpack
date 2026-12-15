## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer semicolon[14,15] ident[15,26] colon[26,27] number[27,28]integer delim[28,29] number[29,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=2 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=4 integer value[13,14]
    declarations[1]: Declaration[15,30] name="grid-column" name[15,26] value[27,30]
      value[0]: Number[27,28] value=1 integer value[27,28]
      value[1]: Delim[28,29] value="/"
      value[2]: Number[29,30] value=3 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 2/4;
  grid-column: 1/3;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:2/1/4/3}
```

## prints {"mode":"copy"}: code

```
a{grid-row:2/4;grid-column:1/3}
```
