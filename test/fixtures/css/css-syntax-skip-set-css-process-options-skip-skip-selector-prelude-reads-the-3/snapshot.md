## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] semicolon[17,18] ident[18,23] colon[23,24] dimension[24,27|24,25|25,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: SimpleBlock[6,17] value="{"
        value[0]: Ident[7,12] value="color"
        value[1]: Colon[12,13] value=":"
        value[2]: Ident[13,16] value="red"
    declarations[1]: Declaration[18,27] name="width" name[18,23] value[24,27]
      value: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: {
    color: red;
  };
  width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:{color:red};width:1px}
```

## prints {"mode":"copy"}: code

```
a{--x:{color:red};width:1px}
```
