## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,44] colon[44,45] dimension[45,48|45,46|46,48]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,33] name="margin-block-start" name[11,29] value[30,33]
      value: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    declarations[2]: Declaration[34,48] name="margin-top" name[34,44] value[45,48]
      value: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  margin-block-start: 2px;
  margin-top: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;margin-block-start:2px;margin-top:1px}
```

## prints {"mode":"copy"}: code

```
a{margin:0;margin-block-start:2px;margin-top:1px}
```
