## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] ident[17,26] colon[26,27] dimension[27,31|27,29|29,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="font-size" name[2,11] value[12,16]
      value: Dimension[12,16] name="px" value=12 integer name[14,16] value[12,14]
    declarations[1]: Declaration[17,31] name="font-size" name[17,26] value[27,31]
      value: Dimension[27,31] name="px" value=-1 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 12px;
  font-size: -1px;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:12px;font-size:-1px}
```

## prints {"mode":"copy"}: code

```
a{font-size:12px;font-size:-1px}
```
