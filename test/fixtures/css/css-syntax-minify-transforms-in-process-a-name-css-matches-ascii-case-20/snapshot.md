## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,23|17,22] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background" name[2,12] value[13,23]
      value: Url[13,23] value="A.PNG" value[17,22]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(A.PNG);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(A.PNG)}
```

## prints {"mode":"copy"}: code

```
a{background:URL(A.PNG)}
```
