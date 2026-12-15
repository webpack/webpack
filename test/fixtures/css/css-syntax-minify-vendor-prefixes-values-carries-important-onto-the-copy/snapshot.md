## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] delim[17,18] ident[18,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="position" important name[2,10] value[11,17]
      value: Ident[11,17] value="sticky"
```

## prints {"mode":"beautify"}: code

```
a {
  position: sticky !important;
}

```

## prints {"mode":"minify"}: code

```
a{position:sticky!important}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9"]}}: code

```
a{position:-webkit-sticky!important;position:sticky!important}
```

## prints {"mode":"copy"}: code

```
a{position:sticky!important}
```
