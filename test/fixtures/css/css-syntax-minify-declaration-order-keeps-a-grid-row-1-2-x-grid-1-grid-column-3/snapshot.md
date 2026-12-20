## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer semicolon[14,15] ident[15,22] colon[22,23] number[23,24]integer semicolon[24,25] ident[25,36] colon[36,37] number[37,38]integer delim[38,39] number[39,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=2 integer value[13,14]
    declarations[1]: Declaration[15,24] name="-x-grid" name[15,22] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
    declarations[2]: Declaration[25,40] name="grid-column" name[25,36] value[37,40]
      value[0]: Number[37,38] value=3 integer value[37,38]
      value[1]: Delim[38,39] value="/"
      value[2]: Number[39,40] value=4 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/2;
  -x-grid: 1;
  grid-column: 3/4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2;-x-grid:1;grid-column:3/4}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{grid-row:1/2;-x-grid:1;grid-column:3/4}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/2;-x-grid:1;grid-column:3/4}
```
