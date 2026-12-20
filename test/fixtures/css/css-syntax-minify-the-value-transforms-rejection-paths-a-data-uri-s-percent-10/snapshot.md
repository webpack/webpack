## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,30|17,29] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="background" name[2,12] value[13,30]
      value: Url[13,30] value="x.png?a=%26b" value[17,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(x.png?a=%26b);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(x.png?a=%26b)}
```

## prints {"mode":"copy"}: code

```
a{background:url(x.png?a=%26b)}
```
