## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] error[22,22]:eof-in-url url[13,22|17,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="background" name[2,12] value[13,22]
      value: Url[13,22] value="a.png" value[17,22]
```

## parses: errors

```
error[22,22]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(a.png);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a.png)}
```

## prints {"mode":"copy"}: code

```
a{background:url(a.png
```
