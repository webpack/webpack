## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] url[13,49|17,48] whitespace[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="content" name[4,11] value[13,49]
      value: Url[13,49] value="http://www.example.com/test.png" value[17,48]
```

## prints {"mode":"beautify"}: code

```
a {
  content: url(http://www.example.com/test.png);
}

```

## prints {"mode":"minify"}: code

```
a{content:url(http://www.example.com/test.png)}
```

## prints {"mode":"copy"}: code

```
a { content: url(http://www.example.com/test.png) ; }
```
