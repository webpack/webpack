## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,10|10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Dimension[8,11] name="q" value=40 integer name[10,11] value[8,10]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 40Q;
}

```

## prints {"mode":"minify"}: code

```
a{width:40Q}
```

## prints {"mode":"copy"}: code

```
a{width:40q}
```
