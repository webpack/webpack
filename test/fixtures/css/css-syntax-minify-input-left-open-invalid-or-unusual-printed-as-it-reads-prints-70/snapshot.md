## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] delim[7,8] colon[8,9] dimension[9,13|9,11|11,13]number right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] dimension[22,26|22,24|24,26]number right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] delim[34,35] colon[35,36] dimension[36,40|36,38|38,40]number right-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] dimension[49,53|49,51|51,53]number right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[14,27] block[15,27]
    prelude: Ident[14,15] value="a"
    declarations: Declaration[16,26] name="width" name[16,21] value[22,26]
      value: Dimension[22,26] name="px" value=0.5 name[24,26] value[22,24]
  rules[2]: QualifiedRule[27,41] block[28,41]
    prelude: Ident[27,28] value="a"
  rules[3]: QualifiedRule[41,54] block[42,54]
    prelude: Ident[41,42] value="a"
    declarations: Declaration[43,53] name="width" name[43,48] value[49,53]
      value: Dimension[49,53] name="px" value=0.5 name[51,53] value[49,51]
```

## parses: errors

```
warning[13,14]:unexpected-right-curly-bracket warning[40,41]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  width&:.5px;
}
a {
  width: 0.5px;
}
a {
  width&:.5px;
}
a {
  width: 0.5px;
}

```

## prints {"mode":"minify"}: code

```
a{width&:.5px;width:.5px}
```

## prints {"mode":"copy"}: code

```
a{width&:.5px}a{width:.5px}a{width&:.5px}a{width:.5px}
```
