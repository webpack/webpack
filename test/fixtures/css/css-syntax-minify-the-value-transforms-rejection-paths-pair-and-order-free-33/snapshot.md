## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,19] semicolon[19,20] ident[20,33] colon[33,34] ident[34,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="align-items" name[2,13] value[14,19]
      value: Ident[14,19] value="RIGHT"
    declarations[1]: Declaration[20,39] name="justify-items" name[20,33] value[34,39]
      value: Ident[34,39] value="RIGHT"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: right;
  justify-items: right;
}

```

## prints {"mode":"minify"}: code

```
a{align-items:right;justify-items:right}
```

## prints {"mode":"copy"}: code

```
a{align-items:RIGHT;justify-items:RIGHT}
```
