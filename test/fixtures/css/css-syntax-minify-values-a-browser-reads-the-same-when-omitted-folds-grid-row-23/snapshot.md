## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="grid-row" name[2,10] value[11,13]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
    declarations[1]: Declaration[14,27] name="grid-column" name[14,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/;grid-column:1}
```
