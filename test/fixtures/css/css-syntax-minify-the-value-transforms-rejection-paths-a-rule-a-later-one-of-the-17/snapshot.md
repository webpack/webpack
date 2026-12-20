## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] dimension[16,19|16,17|17,19]integer right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,38] right-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,50] colon[50,51] dimension[51,54|51,52|52,54]integer right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,19] name="top" name[12,15] value[16,19]
      value: Dimension[16,19] name="px" value=2 integer name[17,19] value[16,17]
  rules[1]: QualifiedRule[20,26] block[21,26]
    prelude: Ident[20,21] value="b"
    declarations: Declaration[22,25] name="x" name[22,23] value[24,25]
      value: Number[24,25] value=1 integer value[24,25]
  rules[2]: QualifiedRule[26,39] block[27,39]
    prelude: Ident[26,27] value="a"
    declarations: Declaration[28,38] name="color" name[28,33] value[34,38]
      value: Ident[34,38] value="blue"
  rules[3]: QualifiedRule[39,45] block[40,45]
    prelude: Ident[39,40] value="c"
    declarations: Declaration[41,44] name="y" name[41,42] value[43,44]
      value: Number[43,44] value=1 integer value[43,44]
  rules[4]: QualifiedRule[45,55] block[46,55]
    prelude: Ident[45,46] value="a"
    declarations: Declaration[47,54] name="top" name[47,50] value[51,54]
      value: Dimension[51,54] name="px" value=1 integer name[52,54] value[51,52]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 2px;
}
b {
  x: 1;
}
a {
  color: blue;
}
c {
  y: 1;
}
a {
  top: 1px;
}

```

## prints {"mode":"minify"}: code

```
b{x:1}a{color:blue}c{y:1}a{top:1px}
```

## prints {"mode":"copy"}: code

```
a{color:red;top:2px}b{x:1}a{color:blue}c{y:1}a{top:1px}
```
