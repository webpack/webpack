## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,29] semicolon[29,30] ident[30,42] colon[42,43] ident[43,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,29] name="-webkit-font-kerning" name[2,22] value[23,29]
      value: Ident[23,29] value="normal"
    declarations[1]: Declaration[30,49] name="font-kerning" name[30,42] value[43,49]
      value: Ident[43,49] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-font-kerning: normal;
  font-kerning: normal;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-font-kerning:normal;font-kerning:normal}
```

## prints {"mode":"minify","environment":{"browsers":["safari 18"]}}: code

```
a{font-kerning:normal}
```

## prints {"mode":"copy"}: code

```
a{-webkit-font-kerning:normal;font-kerning:normal}
```
