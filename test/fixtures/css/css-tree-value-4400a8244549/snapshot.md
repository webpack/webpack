## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,24|8,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="p" name[2,3] value[4,24]
      value: Url[4,24] value="http://test.com" value[8,23]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(http://test.com);
}

```

## prints {"mode":"minify"}: code

```
a{p:url(http://test.com)}
```

## prints {"mode":"copy"}: code

```
a{p:url(http://test.com)}
```
