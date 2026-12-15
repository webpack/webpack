## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,22] semicolon[22,23] whitespace[23,24] ident[24,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer semicolon[36,37] whitespace[37,38] ident[38,43] colon[43,44] whitespace[44,45] ident[45,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="width" name[4,9] value[11,22]
      value: Ident[11,22] value="fit-content"
    declarations[1]: Declaration[24,36] name="height" name[24,30] value[32,36]
      value: Dimension[32,36] name="px" value=32 integer name[34,36] value[32,34]
    declarations[2]: Declaration[38,61] name="width" name[38,43] value[45,61]
      value: Ident[45,61] value="-moz-fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: fit-content;
  height: 32px;
  width: -moz-fit-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:fit-content;height:32px;width:-moz-fit-content}
```

## prints {"mode":"copy"}: code

```
p { width: fit-content; height: 32px; width: -moz-fit-content; }
```
