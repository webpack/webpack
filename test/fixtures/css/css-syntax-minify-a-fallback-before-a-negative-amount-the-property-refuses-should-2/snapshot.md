## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,12|8,10|10,12]integer semicolon[12,13] ident[13,18] colon[18,19] dimension[19,23|19,21|21,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="width" name[2,7] value[8,12]
      value: Dimension[8,12] name="px" value=12 integer name[10,12] value[8,10]
    declarations[1]: Declaration[13,23] name="width" name[13,18] value[19,23]
      value: Dimension[19,23] name="px" value=-1 integer name[21,23] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 12px;
  width: -1px;
}

```

## prints {"mode":"minify"}: code

```
a{width:12px;width:-1px}
```

## prints {"mode":"copy"}: code

```
a{width:12px;width:-1px}
```
