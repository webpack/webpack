## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,27|17,26] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background" name[2,12] value[13,27]
      value: Url[13,27] value="data:t,ab" value[17,26]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(data:t,ab);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:t,ab)}
```

## prints {"mode":"copy"}: code

```
a{background:url(data:t,ab)}
```
