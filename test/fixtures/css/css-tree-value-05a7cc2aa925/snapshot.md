## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] dimension[5,13|5,12|12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value[0]: Ident[4,5] value="u"
      value[1]: Dimension[5,13] name="z" value=123456 integer name[12,13] value[5,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+123456z;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 123456z}
```

## prints {"mode":"copy"}: code

```
a{p:u+123456z}
```
