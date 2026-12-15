## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[16,17]:unexpected-character-in-url bad-url[4,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="p" name[2,3] value[4,42]
      value: BadUrl[4,42] value="url(/*test*/'http://test.com'/*test*/)"
```

## parses: errors

```
warning[16,17]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(/*test*/'http://test.com'/*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:url(/*test*/'http://test.com'/*test*/)}
```

## prints {"mode":"copy"}: code

```
a{p:url(/*test*/'http://test.com'/*test*/)}
```
