## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] percentage[19,23|19,22]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="text-size-adjust" name[2,18] value[19,23]
      value: Percentage[19,23] value=100 integer value[19,22]
```

## prints {"mode":"beautify"}: code

```
a {
  text-size-adjust: 100%;
}

```

## prints {"mode":"minify"}: code

```
a{text-size-adjust:100%}
```

## prints {"mode":"minify","environment":{"browsers":["edge 15"]}}: code

```
a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;text-size-adjust:100%}
```

## prints {"mode":"minify","environment":{"browsers":["ie_mob 11"]}}: code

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

## prints {"mode":"copy"}: code

```
a{text-size-adjust:100%}
```
