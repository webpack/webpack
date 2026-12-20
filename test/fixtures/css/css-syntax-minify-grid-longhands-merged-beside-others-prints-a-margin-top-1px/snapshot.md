## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[27,35] name="margin" name[27,33] value[34,35]
      value: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  color: red;
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin-top:1px;margin:0}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;color:red;margin:0}
```
