## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,28|10,25] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="p" name[2,3] value[4,28]
      value: Url[4,28] value="http://test.com" value[10,25]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(  http://test.com  );
}
```

## prints {"mode":"minify"}: code

```
a{p:url(http://test.com)}
```

## prints {"mode":"copy"}: code

```
a{p:url(  http://test.com  )}
```
