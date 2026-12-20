## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,16|12,14|14,16]integer right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] dimension[29,33|29,31|31,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="font-size" name[2,11] value[12,16]
      value: Dimension[12,16] name="px" value=12 integer name[14,16] value[12,14]
  rules[1]: QualifiedRule[17,34] block[18,34]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,33] name="font-size" name[19,28] value[29,33]
      value: Dimension[29,33] name="px" value=-1 integer name[31,33] value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 12px;
}
a {
  font-size: -1px;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:12px}a{font-size:-1px}
```

## prints {"mode":"copy"}: code

```
a{font-size:12px}a{font-size:-1px}
```
