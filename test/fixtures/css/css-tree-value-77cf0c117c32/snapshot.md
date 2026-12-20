## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] bad-url[4,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="p" name[2,3] value[4,18]
      value: BadUrl[4,18] value="url(a - b.png)"
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(a - b.png);
}

```

## prints {"mode":"minify"}: code

```
a{p:url(a - b.png)}
```

## prints {"mode":"copy"}: code

```
a{p:url(a - b.png)}
```
