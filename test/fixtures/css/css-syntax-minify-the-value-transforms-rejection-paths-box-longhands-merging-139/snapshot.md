## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,39] colon[39,40] ident[40,43] semicolon[43,44] ident[44,57] colon[57,58] dimension[58,61|58,59|59,61]integer semicolon[61,62] ident[62,73] colon[73,74] dimension[74,77|74,75|75,77]integer right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,33] name="margin-right" name[17,29] value[30,33]
      value: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    declarations[2]: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
    declarations[3]: Declaration[44,61] name="margin-bottom" name[44,57] value[58,61]
      value: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
    declarations[4]: Declaration[62,77] name="margin-left" name[62,73] value[74,77]
      value: Dimension[74,77] name="px" value=2 integer name[75,77] value[74,75]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-right: 2px;
  color: red;
  margin-bottom: 1px;
  margin-left: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-right:2px;color:red;margin-bottom:1px;margin-left:2px}
```
