## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] ident[24,28] semicolon[28,29] ident[29,45] colon[45,46] ident[46,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="-moz-text-size-adjust" name[2,23] value[24,28]
      value: Ident[24,28] value="none"
    declarations[1]: Declaration[29,50] name="text-size-adjust" name[29,45] value[46,50]
      value: Ident[46,50] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-text-size-adjust: none;
  text-size-adjust: none;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-text-size-adjust:none;text-size-adjust:none}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 130"]}}: code

```
a{-moz-text-size-adjust:none;text-size-adjust:none}
```

## prints {"mode":"copy"}: code

```
a{-moz-text-size-adjust:none;text-size-adjust:none}
```
