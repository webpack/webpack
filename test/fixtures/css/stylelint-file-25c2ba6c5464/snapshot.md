## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] hash[16,23|17,23]# semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] dimension[36,39|36,37|37,39]integer semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,26] block[7,26]
    prelude[0]: Ident[5,6] value="a"
    prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[9,23] name="color" name[9,14] value[16,23]
      value: Hash[16,23] value="zzzzzz" id name[17,23]
  rules[2]: QualifiedRule[27,42] block[29,42]
    prelude[0]: Ident[27,28] value="a"
    prelude[1]: Whitespace[28,29] value=" "
    declarations: Declaration[31,39] name="top" name[31,34] value[36,39]
      value: Dimension[36,39] name="px" value=0 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
}
a {
  color: #zzzzzz;
}
a {
  top: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{color:#zzzzzz;top:0}
```

## prints {"mode":"copy"}: code

```
a {}
a { color: #zzzzzz; }
a { top: 0px; }

```
