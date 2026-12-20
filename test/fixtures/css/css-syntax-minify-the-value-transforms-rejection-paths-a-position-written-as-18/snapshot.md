## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] percentage[19,22|19,21]integer whitespace[22,23] percentage[23,27|23,26]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transform-origin" name[2,18] value[19,27]
      value[0]: Percentage[19,22] value=50 integer value[19,21]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Percentage[23,27] value=100 integer value[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: 50% 100%;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:bottom}
```

## prints {"mode":"minify","environment":{"browsers":["opera 12"]}}: code

```
a{-o-transform-origin:50% 100%;transform-origin:50% 100%}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140"]}}: code

```
a{transform-origin:bottom}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:50% 100%}
```
