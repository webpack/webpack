## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,12] delim[12,13] ident[13,14] semicolon[14,15] ident[15,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="grid-row" name[2,10] value[11,14]
      value[0]: Ident[11,12] value="a"
      value[1]: Delim[12,13] value="/"
      value[2]: Ident[13,14] value="b"
    declarations[1]: Declaration[15,28] name="grid-column" name[15,26] value[27,28]
      value: Ident[27,28] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: a/b;
  grid-column: c;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:a/c/b}
```

## prints {"mode":"copy"}: code

```
a{grid-row:a/b;grid-column:c}
```
