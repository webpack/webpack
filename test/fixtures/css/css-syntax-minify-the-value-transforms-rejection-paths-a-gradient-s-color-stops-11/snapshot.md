## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,23|13,22] url[23,33|27,32] whitespace[33,34] percentage[34,38|34,37]integer right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="background" name[2,12] value[13,39]
      value: Function[13,39] name="image-set" name[13,22]
        value[0]: Url[23,33] value="a.png" value[27,32]
        value[1]: Whitespace[33,34] value=" "
        value[2]: Percentage[34,38] value=100 integer value[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  background: image-set(url(a.png) 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:image-set(url(a.png) 100%)}
```

## prints {"mode":"copy"}: code

```
a{background:image-set(url(a.png) 100%)}
```
