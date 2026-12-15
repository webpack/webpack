## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="line-clamp" name[2,12] value[13,14]
      value: Number[13,14] value=2 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  line-clamp: 2;
}

```

## prints {"mode":"minify"}: code

```
a{line-clamp:2}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 130"]}}: code

```
a{-webkit-line-clamp:2;line-clamp:2}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 67"]}}: code

```
a{line-clamp:2}
```

## prints {"mode":"copy"}: code

```
a{line-clamp:2}
```
