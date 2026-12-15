## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,15] whitespace[15,16] number[16,17]integer semicolon[17,18] ident[18,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="grid-row" name[2,10] value[11,17]
      value[0]: Ident[11,15] value="span"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
    declarations[1]: Declaration[18,31] name="grid-column" name[18,29] value[30,31]
      value: Number[30,31] value=1 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: span 0;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:span 0;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:span 0;grid-column:1}
```
