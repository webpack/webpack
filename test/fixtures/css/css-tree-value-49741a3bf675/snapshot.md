## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,23|10,20] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="p" name[2,3] value[4,23]
      value: Url[4,23] value="p(1).png" value[10,20]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(  p\(1\).png  );
}

```

## prints {"mode":"minify"}: code

```
a{p:url(p\(1\).png)}
```

## prints {"mode":"copy"}: code

```
a{p:url(  p\(1\).png  )}
```
