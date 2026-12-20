## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,23|17,22] whitespace[23,24] ident[24,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="background" name[2,12] value[13,29]
      value[0]: Url[13,23] value="x.png" value[17,22]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,29] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(x.png) white;
}

```

## prints {"mode":"minify"}: code

```
a{background:url(x.png)#fff}
```

## prints {"mode":"copy"}: code

```
a{background:url(x.png) white}
```
