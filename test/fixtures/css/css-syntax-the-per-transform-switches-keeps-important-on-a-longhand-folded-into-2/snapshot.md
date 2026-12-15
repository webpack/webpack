## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer whitespace[12,13] delim[13,14] ident[14,23] semicolon[23,24] ident[24,36] colon[36,37] number[37,38]integer whitespace[38,39] delim[39,40] ident[40,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="grid-row" important name[2,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[24,49] name="grid-row-end" important name[24,36] value[37,38]
      value: Number[37,38] value=3 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1 !important;
  grid-row-end: 3 !important;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/3!important}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1 !important;grid-row-end:3 !important}
```
