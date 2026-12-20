## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,51] colon[51,52] number[52,53]integer semicolon[53,54] ident[54,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[1,72]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="grid-row-start" name[2,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
    declarations[1]: Declaration[19,38] name="grid-column-start" name[19,36] value[37,38]
      value: Number[37,38] value=2 integer value[37,38]
    declarations[2]: Declaration[39,53] name="grid-row-end" name[39,51] value[52,53]
      value: Number[52,53] value=3 integer value[52,53]
    declarations[3]: Declaration[54,71] name="grid-column-end" name[54,69] value[70,71]
      value: Number[70,71] value=4 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: 1;
  grid-column-start: 2;
  grid-row-end: 3;
  grid-column-end: 4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/2/3/4}
```

## prints {"mode":"copy"}: code

```
a{grid-row-start:1;grid-column-start:2;grid-row-end:3;grid-column-end:4}
```
