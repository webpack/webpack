## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] dimension[5,14|5,12|12,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value[0]: Ident[4,5] value="u"
      value[1]: Dimension[5,14] name="-x" value=123456 integer name[12,14] value[5,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+123456-x;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 123456-x}
```

## prints {"mode":"copy"}: code

```
a{p:u+123456-x}
```
