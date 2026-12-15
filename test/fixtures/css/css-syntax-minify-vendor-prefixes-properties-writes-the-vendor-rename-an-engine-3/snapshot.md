## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] url[14,20|18,19] whitespace[20,21] number[21,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="mask-border" name[2,13] value[14,23]
      value[0]: Url[14,20] value="x" value[18,19]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Number[21,23] value=30 integer value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  mask-border: url(x) 30;
}

```

## prints {"mode":"minify"}: code

```
a{mask-border:url(x)30}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9"]}}: code

```
a{-webkit-mask-box-image:url(x) 30;mask-border:url(x) 30}
```

## prints {"mode":"copy"}: code

```
a{mask-border:url(x) 30}
```
