## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] error[20,20]:eof-in-url url[13,20|17,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="background" name[2,12] value[13,20]
      value: Url[13,20] value="x)" value[17,20]
```

## parses: errors

```
error[20,20]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(x\));
}

```

## prints {"mode":"minify"}: code

```
a{background:url(x\))}
```

## prints {"mode":"copy"}: code

```
a{background:url(x\)
```
