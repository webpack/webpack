## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] ident[13,20] semicolon[20,21] ident[21,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="grid-row" name[2,10] value[11,20]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Delim[12,13] value="/"
      value[2]: Ident[13,20] value="default"
    declarations[1]: Declaration[21,34] name="grid-column" name[21,32] value[33,34]
      value: Number[33,34] value=1 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1/default;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/default;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1/default;grid-column:1}
```
