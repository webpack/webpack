## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,34|17,33] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="background" name[2,12] value[13,34]
      value: Url[13,34] value="data:t,a%20b%3c" value[17,33]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(data:t,a\%20b%3c);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:t,a\%20b%3c)}
```

## prints {"mode":"copy"}: code

```
a{background:url(data:t,a\%20b%3c)}
```
