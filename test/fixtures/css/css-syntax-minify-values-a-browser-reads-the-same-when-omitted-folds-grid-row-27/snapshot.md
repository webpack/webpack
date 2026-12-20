## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer delim[14,15] ident[15,24] semicolon[24,25] ident[25,36] colon[36,37] number[37,38]integer delim[38,39] number[39,40]integer delim[40,41] ident[41,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="grid-row" important name[2,10] value[11,14]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=2 integer value[13,14]
    declarations[1]: Declaration[25,50] name="grid-column" important name[25,36] value[37,40]
      value[0]: Number[37,38] value=3 integer value[37,38]
      value[1]: Delim[38,39] value="/"
      value[2]: Number[39,40] value=4 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/2 !important;
  grid-column: 3/4 !important;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/3/2/4!important}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/2!important;grid-column:3/4!important}
```
