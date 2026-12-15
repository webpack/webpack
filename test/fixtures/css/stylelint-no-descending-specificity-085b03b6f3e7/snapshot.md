## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] ident[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] ident[40,41] whitespace[41,42] ident[42,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] whitespace[52,53] ident[53,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,19] block[4,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,16] name="color" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: QualifiedRule[20,59] block[44,59]
    prelude[0]: Ident[20,21] value="a"
    prelude[1]: Whitespace[21,22] value=" "
    prelude[2]: Ident[22,23] value="b"
    prelude[3]: Whitespace[23,24] value=" "
    prelude[4]: Ident[24,25] value="a"
    prelude[5]: Whitespace[25,26] value=" "
    prelude[6]: Ident[26,27] value="b"
    prelude[7]: Whitespace[27,28] value=" "
    prelude[8]: Ident[28,29] value="a"
    prelude[9]: Whitespace[29,30] value=" "
    prelude[10]: Ident[30,31] value="b"
    prelude[11]: Whitespace[31,32] value=" "
    prelude[12]: Ident[32,33] value="a"
    prelude[13]: Whitespace[33,34] value=" "
    prelude[14]: Ident[34,35] value="b"
    prelude[15]: Whitespace[35,36] value=" "
    prelude[16]: Ident[36,37] value="a"
    prelude[17]: Whitespace[37,38] value=" "
    prelude[18]: Ident[38,39] value="b"
    prelude[19]: Whitespace[39,40] value=" "
    prelude[20]: Ident[40,41] value="a"
    prelude[21]: Whitespace[41,42] value=" "
    prelude[22]: Ident[42,43] value="b"
    prelude[23]: Whitespace[43,44] value=" "
    declarations: Declaration[46,56] name="color" name[46,51] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
a b {
  color: red;
}
a b a b a b a b a b a b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a b,a b a b a b a b a b a b{color:red}
```

## prints {"mode":"copy"}: code

```
a b { color: red; } a b a b a b a b a b a b { color: red; }
```
