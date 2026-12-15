## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] semicolon[11,12] ident[12,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="grid-row" name[2,10]
    declarations[1]: Declaration[12,25] name="grid-column" name[12,23] value[24,25]
      value: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: ;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:;grid-column:1}
```
