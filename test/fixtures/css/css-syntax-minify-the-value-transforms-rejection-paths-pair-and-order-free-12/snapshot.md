## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] semicolon[18,19] ident[19,32] colon[32,33] ident[33,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="align-items" name[2,13] value[14,18]
      value: Ident[14,18] value="left"
    declarations[1]: Declaration[19,37] name="justify-items" name[19,32] value[33,37]
      value: Ident[33,37] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: left;
  justify-items: left;
}

```

## prints {"mode":"minify"}: code

```
a{align-items:left;justify-items:left}
```

## prints {"mode":"copy"}: code

```
a{align-items:left;justify-items:left}
```
