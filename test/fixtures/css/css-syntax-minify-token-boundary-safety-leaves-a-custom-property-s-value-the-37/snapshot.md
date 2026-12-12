## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[10,11]:eof-in-escape error[11,11]:eof-in-url url[4,11|9,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value: Url[4,11] value="x�" value[9,11]
```

## parses: errors

```
error[10,11]:eof-in-escape error[11,11]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  b: url( x�);
}
```

## prints {"mode":"minify"}: code

```
a{b:url(x�)}
```

## prints {"mode":"copy"}: code

```
a{b:url( x\
```
