## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] right-curly-bracket[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] number[26,27]integer whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,38] colon[38,39] whitespace[39,40] number[40,41]integer whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[17,29] block[19,29]
    prelude[0]: Ident[17,18] value="b"
    prelude[1]: Whitespace[18,19] value=" "
    declarations: Declaration[21,28] name="top" name[21,24] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
  rules[2]: QualifiedRule[30,43] block[32,43]
    prelude[0]: Ident[30,31] value="c"
    prelude[1]: Whitespace[31,32] value=" "
    declarations: Declaration[34,42] name="left" name[34,38] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  top: 0;
}
c {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{top:0}c{left:0}
```

## prints {"mode":"copy"}: code

```
a { color: red }
b { top: 0 }
c { left: 0 }
```
