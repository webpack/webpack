## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,11|8,10] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value: Url[4,11] value="x�" value[8,10]
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(x�);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(x�)}
```

## prints {"mode":"copy"}: code

```
a{b:url(x�)}
```
