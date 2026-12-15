## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,12|8,11] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="b" name[2,3] value[4,12]
      value: Url[4,12] value="./i" value[8,11]
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(./i);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(./i)}
```

## prints {"mode":"copy"}: code

```
a{b:url(./i)}
```
