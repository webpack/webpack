## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] semicolon[13,14] ident[14,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="grid-area" name[2,11] value[12,13]
      value: Ident[12,13] value="a"
    declarations[1]: Declaration[14,28] name="grid-row-end" name[14,26] value[27,28]
      value: Ident[27,28] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: a;
  grid-row-end: b;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:a/a/b}
```

## prints {"mode":"copy"}: code

```
a{grid-area:a;grid-row-end:b}
```
