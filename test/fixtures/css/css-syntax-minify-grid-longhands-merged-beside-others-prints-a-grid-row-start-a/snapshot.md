## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,18] semicolon[18,19] ident[19,31] colon[31,32] ident[32,33] semicolon[33,34] ident[34,51] colon[51,52] ident[52,53] semicolon[53,54] ident[54,69] colon[69,70] ident[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[1,72]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="grid-row-start" name[2,16] value[17,18]
      value: Ident[17,18] value="a"
    declarations[1]: Declaration[19,33] name="grid-row-end" name[19,31] value[32,33]
      value: Ident[32,33] value="b"
    declarations[2]: Declaration[34,53] name="grid-column-start" name[34,51] value[52,53]
      value: Ident[52,53] value="c"
    declarations[3]: Declaration[54,71] name="grid-column-end" name[54,69] value[70,71]
      value: Ident[70,71] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: a;
  grid-row-end: b;
  grid-column-start: c;
  grid-column-end: d;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:a/c/b/d}
```

## prints {"mode":"copy"}: code

```
a{grid-row-start:a;grid-row-end:b;grid-column-start:c;grid-column-end:d}
```
