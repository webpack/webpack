## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] dimension[14,20|14,18|18,20]number left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] ident[29,30] right-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] dimension[39,45|39,43|43,45]number right-curly-bracket[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] ident[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,52] block[7,52]
    prelude: Ident[6,7] value="a"
    rules[0]: QualifiedRule[8,25] block[20,25]
      prelude[0]: Ident[8,13] value="width"
      prelude[1]: Colon[13,14] value=":"
      prelude[2]: Dimension[14,20] name="pa" value=0.5 name[18,20] value[14,18]
      declarations: Declaration[21,24] name="b" name[21,22] value[23,24]
        value: Ident[23,24] value="c"
    rules[1]: QualifiedRule[25,31] block[26,31]
      prelude: Ident[25,26] value="a"
      declarations: Declaration[27,30] name="b" name[27,28] value[29,30]
        value: Ident[29,30] value="c"
    rules[2]: QualifiedRule[31,46] block[32,46]
      prelude: Ident[31,32] value="a"
      declarations: Declaration[33,45] name="width" name[33,38] value[39,45]
        value: Dimension[39,45] name="px" value=0.5 name[43,45] value[39,43]
    rules[3]: QualifiedRule[46,52] block[47,52]
      prelude: Ident[46,47] value="a"
      declarations: Declaration[48,51] name="b" name[48,49] value[50,51]
        value: Ident[50,51] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  width:0.50pa {
    b: c;
  }
  a {
    b: c;
  }
  a {
    width: 0.50px;
  }
  a {
    b: c;
  }
}
```

## prints {"mode":"minify"}: code

```
a{b:c;width:0.50pa{b:c}a{width:.5px;b:c}}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{width:0.50pa{b:c}a{b:c}a{width:0.50px}a{b:c}
```
