## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] delim[20,21] ident[21,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="align-items" important name[2,13] value[14,20]
      value: Ident[14,20] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: center !important;
}

```

## prints {"mode":"minify"}: code

```
a{align-items:center!important}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{-ms-flex-align:center!important;align-items:center!important}
```

## prints {"mode":"copy"}: code

```
a{align-items:center!important}
```
