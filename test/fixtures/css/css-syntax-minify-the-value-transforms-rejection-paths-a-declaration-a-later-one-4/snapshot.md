## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,27] colon[27,28] dimension[28,31|28,29|29,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,31] name="margin-top" name[17,27] value[28,31]
      value: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-top: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-top:2px}
```
