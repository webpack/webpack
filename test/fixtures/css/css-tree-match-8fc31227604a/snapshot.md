## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,13|8,12] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Url[4,13] value="test" value[8,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(test);
}

```

## prints {"mode":"minify"}: code

```
a{p:url(test)}
```

## prints {"mode":"copy"}: code

```
a{p:url(test)}
```
