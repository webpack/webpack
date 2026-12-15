## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer whitespace[12,13] number[13,14]integer semicolon[14,15] ident[15,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Number[13,14] value=2 integer value[13,14]
    declarations[1]: Declaration[15,28] name="grid-column" name[15,26] value[27,28]
      value: Number[27,28] value=1 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1 2;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1 2;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1 2;grid-column:1}
```
