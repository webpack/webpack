## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,18] colon[18,19] dimension[19,22|19,20|20,22]integer semicolon[22,23] ident[23,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,39] colon[39,40] ident[40,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="e"
    declarations[0]: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
    declarations[1]: Declaration[8,22] name="margin-top" name[8,18] value[19,22]
      value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    declarations[2]: Declaration[23,31] name="margin" name[23,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[3]: Declaration[32,45] name="display" name[32,39] value[40,45]
      value: Ident[40,45] value="block"
```

## prints {"mode":"beautify"}: code

```
e {
  top: 0;
  margin-top: 1px;
  margin: 0;
  display: block;
}

```

## prints {"mode":"minify"}: code

```
e{margin-top:1px;margin:0;display:block;top:0}
```

## prints {"mode":"copy"}: code

```
e{top:0;margin-top:1px;margin:0;display:block}
```
