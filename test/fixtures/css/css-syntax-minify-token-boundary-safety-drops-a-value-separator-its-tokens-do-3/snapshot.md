## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,23|17,22] whitespace[23,24] ident[24,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="background" name[2,12] value[13,33]
      value[0]: Url[13,23] value="a.png" value[17,22]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,33] value="no-repeat"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(a.png) no-repeat;
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a.png)no-repeat}
```

## prints {"mode":"copy"}: code

```
a{background:url(a.png) no-repeat}
```
