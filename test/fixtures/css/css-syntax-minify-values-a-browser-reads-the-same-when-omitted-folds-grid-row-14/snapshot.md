## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer semicolon[12,13] ident[13,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="grid-row" name[2,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[13,23] name="grid-row" name[13,21] value[22,23]
      value: Number[22,23] value=2 integer value[22,23]
    declarations[2]: Declaration[24,37] name="grid-column" name[24,35] value[36,37]
      value: Number[36,37] value=1 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1;
  grid-row: 2;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:2/1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1;grid-row:2;grid-column:1}
```
