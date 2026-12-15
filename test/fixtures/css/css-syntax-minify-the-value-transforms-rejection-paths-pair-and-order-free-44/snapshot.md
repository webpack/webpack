## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,24] colon[24,25] ident[25,31] semicolon[31,32] ident[32,54] colon[54,55] dimension[55,58|55,56|56,58]integer semicolon[58,59] ident[59,81] colon[81,82] hash[82,86|83,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[1,87]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,31] name="border-block-end-style" name[2,24] value[25,31]
      value: Ident[25,31] value="dashed"
    declarations[1]: Declaration[32,58] name="border-block-end-width" name[32,54] value[55,58]
      value: Dimension[55,58] name="px" value=2 integer name[56,58] value[55,56]
    declarations[2]: Declaration[59,86] name="border-block-end-color" name[59,81] value[82,86]
      value: Hash[82,86] value="00f" name[83,86]
```

## prints {"mode":"beautify"}: code

```
a {
  border-block-end-style: dashed;
  border-block-end-width: 2px;
  border-block-end-color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{border-block-end:2px dashed#00f}
```

## prints {"mode":"copy"}: code

```
a{border-block-end-style:dashed;border-block-end-width:2px;border-block-end-color:#00f}
```
