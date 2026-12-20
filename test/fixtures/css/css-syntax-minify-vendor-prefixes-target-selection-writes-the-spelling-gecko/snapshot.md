## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="text-size-adjust" name[2,18] value[19,23]
      value: Ident[19,23] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  text-size-adjust: none;
}

```

## prints {"mode":"minify"}: code

```
a{text-size-adjust:none}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 130"]}}: code

```
a{-moz-text-size-adjust:none;text-size-adjust:none}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 13"]}}: code

```
a{text-size-adjust:none}
```

## prints {"mode":"copy"}: code

```
a{text-size-adjust:none}
```
