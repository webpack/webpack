## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] url[18,28|22,27] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background" name[2,12] value[13,28]
      value[0]: Ident[13,17] value="none"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Url[18,28] value="a.png" value[22,27]
```

## prints {"mode":"beautify"}: code

```
a {
  background: none url(a.png);
}

```

## prints {"mode":"minify"}: code

```
a{background:none url(a.png)}
```

## prints {"mode":"copy"}: code

```
a{background:none url(a.png)}
```
