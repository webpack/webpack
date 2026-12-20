## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,16|12,14|14,16]integer right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,40] colon[40,41] dimension[41,45|41,43|43,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="font-size" name[2,11] value[12,16]
      value: Dimension[12,16] name="px" value=12 integer name[14,16] value[12,14]
  rules[1]: QualifiedRule[17,29] block[18,29]
    prelude: Ident[17,18] value="b"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
  rules[2]: QualifiedRule[29,46] block[30,46]
    prelude: Ident[29,30] value="a"
    declarations: Declaration[31,45] name="font-size" name[31,40] value[41,45]
      value: Dimension[41,45] name="px" value=-1 integer name[43,45] value[41,43]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 12px;
}
b {
  color: red;
}
a {
  font-size: -1px;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:12px}b{color:red}a{font-size:-1px}
```

## prints {"mode":"copy"}: code

```
a{font-size:12px}b{color:red}a{font-size:-1px}
```
