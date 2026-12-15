## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] ident[13,14] semicolon[14,15] ident[15,30] colon[30,31] ident[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,14] name="grid-area" name[3,12] value[13,14]
      value: Ident[13,14] value="a"
    declarations[1]: Declaration[15,32] name="grid-column-end" name[15,30] value[31,32]
      value: Ident[31,32] value="b"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: a;
  grid-column-end: b;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:a/a/a/b}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-area:a/a/a/b}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:a;grid-column-end:b}
```
