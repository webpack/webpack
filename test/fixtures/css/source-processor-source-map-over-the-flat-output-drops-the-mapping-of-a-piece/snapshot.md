## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] whitespace[11,12] colon[12,13] whitespace[13,14] ident[14,17] whitespace[17,18] semicolon[18,19] whitespace[19,22] ident[22,27] whitespace[27,28] colon[28,29] whitespace[29,30] ident[30,34] whitespace[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,45] ident[45,50] whitespace[50,51] colon[51,52] whitespace[52,53] ident[53,57] whitespace[57,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,18] name="color" name[6,11] value[14,17]
      value: Ident[14,17] value="red"
    declarations[1]: Declaration[22,35] name="color" name[22,27] value[30,34]
      value: Ident[30,34] value="blue"
  rules[1]: QualifiedRule[39,61] block[41,61]
    prelude[0]: Ident[39,40] value="b"
    prelude[1]: Whitespace[40,41] value=" "
    declarations: Declaration[45,58] name="color" name[45,50] value[53,57]
      value: Ident[53,57] value="lime"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: blue;
}
b {
  color: lime;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue}b{color:lime}
```

## prints {"mode":"copy"}: code

```
a {
  color : red ;
  color : blue ;
}
b {
  color : lime ;
}

```
