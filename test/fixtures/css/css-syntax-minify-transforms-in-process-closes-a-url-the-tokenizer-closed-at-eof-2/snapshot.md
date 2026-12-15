## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] error[22,23]:eof-in-escape error[23,23]:eof-in-url url[13,23|17,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background" name[2,12] value[13,23]
      value: Url[13,23] value="a.png�" value[17,23]
```

## parses: errors

```
error[22,23]:eof-in-escape error[23,23]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(a.png�);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a.png�)}
```

## prints {"mode":"copy"}: code

```
a{background:url(a.png\
```
