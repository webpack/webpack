## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,40|8,39] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="p" name[2,3] value[4,40]
      value: Url[4,40] value="/*test*/http://test.com/*test*/" value[8,39]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(/*test*/http://test.com/*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:url(/*test*/http://test.com/*test*/)}
```

## prints {"mode":"copy"}: code

```
a{p:url(/*test*/http://test.com/*test*/)}
```
