## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,18] semicolon[18,19] ident[19,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="grid-row" name[2,10] value[11,18]
      value: Ident[11,18] value="inherit"
    declarations[1]: Declaration[19,32] name="grid-column" name[19,30] value[31,32]
      value: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: inherit;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:inherit;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:inherit;grid-column:1}
```
