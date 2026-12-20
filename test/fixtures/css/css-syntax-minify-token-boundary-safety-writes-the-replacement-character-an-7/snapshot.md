## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] error[13,14]:eof-in-escape error[14,14]:eof-in-url url[6,14|10,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--x" name[2,5] value[6,14]
      value: Url[6,14] value="foo�" value[10,14]
```

## parses: errors

```
error[13,14]:eof-in-escape error[14,14]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  --x: url(foo�);
}

```

## prints {"mode":"minify"}: code

```
a{--x:url(foo�)}
```

## prints {"mode":"copy"}: code

```
a{--x:url(foo\
```
