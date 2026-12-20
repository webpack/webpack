## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer semicolon[12,13] ident[13,23] colon[23,24] dimension[24,27|24,25|25,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="margin" name[2,8] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[13,27] name="margin-top" name[13,23] value[24,27]
      value: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px;
  margin-top: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
a{margin:1px;margin-top:2px}
```

## prints {"mode":"copy"}: code

```
a{margin:1px;margin-top:2px}
```
