## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] number[13,14]integer delim[14,15] number[15,16]integer semicolon[16,17] ident[17,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="grid-row" name[2,10] value[11,16]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,14] value=2 integer value[13,14]
      value[3]: Delim[14,15] value="/"
      value[4]: Number[15,16] value=3 integer value[15,16]
    declarations[1]: Declaration[17,30] name="grid-column" name[17,28] value[29,30]
      value: Number[29,30] value=1 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/2/3;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2/3;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/2/3;grid-column:1}
```
