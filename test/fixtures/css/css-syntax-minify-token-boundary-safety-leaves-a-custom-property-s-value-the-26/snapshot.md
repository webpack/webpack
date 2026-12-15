## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] error[11,12]:eof-in-escape error[12,12]:eof-in-url url[6,12|10,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="--u" name[2,5] value[6,12]
      value: Url[6,12] value="x�" value[10,12]
```

## parses: errors

```
error[11,12]:eof-in-escape error[12,12]:eof-in-url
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
a{--u:url(x\
```
