## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,10|8,9] whitespace[10,11] url[11,17|15,16] whitespace[17,18] url[18,24|22,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="b" name[2,3] value[4,24]
      value[0]: Url[4,10] value="u" value[8,9]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Url[11,17] value="u" value[15,16]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Url[18,24] value="u" value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(u) url(u) url(u);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(u)url(u)url(u)}
```

## prints {"mode":"copy"}: code

```
a{b:url(u) url(u) url(u)}
```
