## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] whitespace[9,10] colon[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] semicolon[16,17] whitespace[17,18] ident[18,21] whitespace[21,22] colon[22,23] whitespace[23,24] number[24,25]integer whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,36] whitespace[36,37] colon[37,38] whitespace[38,39] dimension[39,42|39,40|40,42]integer whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="color" name[4,9] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[18,26] name="top" name[18,21] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
  rules[1]: QualifiedRule[28,44] block[30,44]
    prelude[0]: Ident[28,29] value="b"
    prelude[1]: Whitespace[29,30] value=" "
    declarations: Declaration[32,43] name="left" name[32,36] value[39,42]
      value: Dimension[39,42] name="px" value=1 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 0;
}
b {
  left: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top:0}b{left:1px}
```

## prints {"mode":"copy"}: code

```
a { color : red ; top : 0 } b { left : 1px }
```
