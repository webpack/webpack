## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] number[21,22]integer semicolon[22,23] ident[23,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="-webkit-line-clamp" name[2,20] value[21,22]
      value: Number[21,22] value=2 integer value[21,22]
    declarations[1]: Declaration[23,35] name="line-clamp" name[23,33] value[34,35]
      value: Number[34,35] value=2 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-line-clamp:2;line-clamp:2}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 130"]}}: code

```
a{-webkit-line-clamp:2;line-clamp:2}
```

## prints {"mode":"copy"}: code

```
a{-webkit-line-clamp:2;line-clamp:2}
```
