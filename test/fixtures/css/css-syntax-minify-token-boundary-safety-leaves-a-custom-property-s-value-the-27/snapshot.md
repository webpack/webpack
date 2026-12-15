## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] url[6,13|10,12] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--u" name[2,5] value[6,13]
      value: Url[6,13] value="x�" value[10,12]
```

## prints {"mode":"beautify"}: code

```
a {
  --u: url(x�);
}

```

## prints {"mode":"minify"}: code

```
a{--u:url(x�)}
```

## prints {"mode":"copy"}: code

```
a{--u:url(x�)}
```
