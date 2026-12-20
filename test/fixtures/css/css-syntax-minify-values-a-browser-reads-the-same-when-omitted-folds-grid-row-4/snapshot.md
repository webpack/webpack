## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,14] delim[14,15] ident[15,19] semicolon[19,20] ident[20,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="grid-row" name[2,10] value[11,19]
      value[0]: Ident[11,14] value="--x"
      value[1]: Delim[14,15] value="/"
      value[2]: Ident[15,19] value="auto"
    declarations[1]: Declaration[20,33] name="grid-column" name[20,31] value[32,33]
      value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: --x/auto;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:--x/1/auto}
```

## prints {"mode":"copy"}: code

```
a{grid-row:--x/auto;grid-column:1}
```
