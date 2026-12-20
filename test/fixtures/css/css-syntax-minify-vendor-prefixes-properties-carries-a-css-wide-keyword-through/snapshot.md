## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="align-items" name[2,13] value[14,21]
      value: Ident[14,21] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: inherit;
}

```

## prints {"mode":"minify"}: code

```
a{align-items:inherit}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{-ms-flex-align:inherit;align-items:inherit}
```

## prints {"mode":"copy"}: code

```
a{align-items:inherit}
```
