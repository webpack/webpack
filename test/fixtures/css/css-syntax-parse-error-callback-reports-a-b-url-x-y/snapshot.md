## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[9,10]:unexpected-character-in-url bad-url[4,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="b" name[2,3] value[4,12]
      value: BadUrl[4,12] value="url(x\"y)"
```

## parses: errors

```
warning[9,10]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(x"y);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(x"y)}
```

## prints {"mode":"copy"}: code

```
a{b:url(x"y)}
```
