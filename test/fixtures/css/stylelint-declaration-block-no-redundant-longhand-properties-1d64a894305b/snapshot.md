## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,25] ident[25,37] colon[37,38] whitespace[38,39] number[39,40]integer semicolon[40,41] whitespace[41,43] ident[43,60] colon[60,61] whitespace[61,62] number[62,63]integer semicolon[63,64] whitespace[64,66] ident[66,81] colon[81,82] whitespace[82,83] number[83,84]integer semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,22] name="grid-row-start" name[5,19] value[21,22]
      value: Number[21,22] value=1 integer value[21,22]
    declarations[1]: Declaration[25,40] name="grid-row-end" name[25,37] value[39,40]
      value: Number[39,40] value=2 integer value[39,40]
    declarations[2]: Declaration[43,63] name="grid-column-start" name[43,60] value[62,63]
      value: Number[62,63] value=3 integer value[62,63]
    declarations[3]: Declaration[66,84] name="grid-column-end" name[66,81] value[83,84]
      value: Number[83,84] value=4 integer value[83,84]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: 1;
  grid-row-end: 2;
  grid-column-start: 3;
  grid-column-end: 4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/3/2/4}
```

## prints {"mode":"copy"}: code

```
a {
	grid-row-start: 1;
	grid-row-end: 2;
	grid-column-start: 3;
	grid-column-end: 4;
}
```
