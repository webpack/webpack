## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,12]integer dimension[12,20|12,19|19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,12] value=123456 integer value[5,12]
      value[2]: Dimension[12,20] name="z" value=-123456 integer name[19,20] value[12,19]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+123456-123456z;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 123456-123456z}
```

## prints {"mode":"copy"}: code

```
a{p:u+123456-123456z}
```
