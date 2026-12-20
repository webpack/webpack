## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] error[24,24]:eof-in-url url[13,24|17,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="background" name[2,12] value[13,24]
      value: Url[13,24] value="a.png\\" value[17,24]
```

## parses: errors

```
error[24,24]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(a.png\\);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a.png\\)}
```

## prints {"mode":"copy"}: code

```
a{background:url(a.png\\
```
