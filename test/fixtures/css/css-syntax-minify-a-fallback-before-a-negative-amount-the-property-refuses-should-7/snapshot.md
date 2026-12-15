## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,18|14,16|16,18]integer semicolon[18,19] ident[19,30] colon[30,31] dimension[31,35|31,33|33,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="margin-left" name[2,13] value[14,18]
      value: Dimension[14,18] name="px" value=12 integer name[16,18] value[14,16]
    declarations[1]: Declaration[19,35] name="margin-left" name[19,30] value[31,35]
      value: Dimension[31,35] name="px" value=-1 integer name[33,35] value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: 12px;
  margin-left: -1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:-1px}
```

## prints {"mode":"copy"}: code

```
a{margin-left:12px;margin-left:-1px}
```
