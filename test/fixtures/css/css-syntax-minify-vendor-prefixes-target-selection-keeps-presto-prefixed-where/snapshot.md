## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] url[15,21|19,20] whitespace[21,22] number[22,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="border-image" name[2,14] value[15,24]
      value[0]: Url[15,21] value="x" value[19,20]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Number[22,24] value=30 integer value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  border-image: url(x) 30;
}

```

## prints {"mode":"minify"}: code

```
a{border-image:url(x)30}
```

## prints {"mode":"minify","environment":{"browsers":["opera 12.1"]}}: code

```
a{-o-border-image:url(x) 30;border-image:url(x) 30}
```

## prints {"mode":"copy"}: code

```
a{border-image:url(x) 30}
```
