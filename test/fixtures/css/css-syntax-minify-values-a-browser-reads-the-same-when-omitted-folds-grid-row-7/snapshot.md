## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer semicolon[12,13] ident[13,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="grid-row" name[2,10] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
    declarations[1]: Declaration[13,26] name="grid-column" name[13,24] value[25,26]
      value: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 0;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:0;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:0;grid-column:1}
```
