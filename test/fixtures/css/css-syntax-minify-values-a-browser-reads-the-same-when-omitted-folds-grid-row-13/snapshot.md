## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer semicolon[14,15] ident[15,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,41] colon[41,42] number[42,43]integer delim[43,44] number[44,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=2 integer value[13,14]
    declarations[1]: Declaration[15,29] name="-ms-grid-row" name[15,27] value[28,29]
      value: Number[28,29] value=1 integer value[28,29]
    declarations[2]: Declaration[30,45] name="grid-column" name[30,41] value[42,45]
      value[0]: Number[42,43] value=3 integer value[42,43]
      value[1]: Delim[43,44] value="/"
      value[2]: Number[44,45] value=4 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/2;
  -ms-grid-row: 1;
  grid-column: 3/4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2;-ms-grid-row:1;grid-column:3/4}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/2;-ms-grid-row:1;grid-column:3/4}
```
