## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,23] colon[23,24] dimension[24,27|24,25|25,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,18] block[9,18]
    prelude: Ident[8,9] value="b"
    declarations: Declaration[10,17] name="top" name[10,13] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
  rules[2]: QualifiedRule[18,28] block[19,28]
    prelude: Ident[18,19] value="c"
    declarations: Declaration[20,27] name="top" name[20,23] value[24,27]
      value: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b {
  top: 1px;
}
c {
  top: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b{top:1px}c{top:2px}
```

## prints {"mode":"copy"}: code

```
a{top:0}b{top:1px}c{top:2px}
```
