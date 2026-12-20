## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] percentage[23,27|23,26]integer semicolon[27,28] ident[28,44] colon[44,45] percentage[45,49|45,48]integer right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="-ms-text-size-adjust" name[2,22] value[23,27]
      value: Percentage[23,27] value=100 integer value[23,26]
    declarations[1]: Declaration[28,49] name="text-size-adjust" name[28,44] value[45,49]
      value: Percentage[45,49] value=100 integer value[45,48]
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-text-size-adjust:100%;text-size-adjust:100%}
```

## prints {"mode":"minify","environment":{"browsers":["edge 79"]}}: code

```
a{text-size-adjust:100%}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{text-size-adjust:100%}
```

## prints {"mode":"minify","environment":{"browsers":["ie_mob 11"]}}: code

```
a{-ms-text-size-adjust:100%;text-size-adjust:100%}
```

## prints {"mode":"copy"}: code

```
a{-ms-text-size-adjust:100%;text-size-adjust:100%}
```
