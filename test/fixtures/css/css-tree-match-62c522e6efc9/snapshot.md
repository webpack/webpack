## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,20|4,10|10,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value: Dimension[4,20] name="n-12345678" value=123456 integer name[10,20] value[4,10]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 123456n-12345678;
}

```

## prints {"mode":"minify"}: code

```
a{p:123456n-12345678}
```

## prints {"mode":"copy"}: code

```
a{p:123456n-12345678}
```
