## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,11] whitespace[11,12] ident[12,15] whitespace[15,16] ident[16,19] whitespace[19,20] ident[20,23] whitespace[23,24] ident[24,27] whitespace[27,28] ident[28,31] whitespace[31,32] ident[32,35] whitespace[35,36] ident[36,39] whitespace[39,40] ident[40,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[44,46]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="div"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,11] value="div"
    prelude[5]: Whitespace[11,12] value=" "
    prelude[6]: Ident[12,15] value="div"
    prelude[7]: Whitespace[15,16] value=" "
    prelude[8]: Ident[16,19] value="div"
    prelude[9]: Whitespace[19,20] value=" "
    prelude[10]: Ident[20,23] value="div"
    prelude[11]: Whitespace[23,24] value=" "
    prelude[12]: Ident[24,27] value="div"
    prelude[13]: Whitespace[27,28] value=" "
    prelude[14]: Ident[28,31] value="div"
    prelude[15]: Whitespace[31,32] value=" "
    prelude[16]: Ident[32,35] value="div"
    prelude[17]: Whitespace[35,36] value=" "
    prelude[18]: Ident[36,39] value="div"
    prelude[19]: Whitespace[39,40] value=" "
    prelude[20]: Ident[40,43] value="div"
    prelude[21]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
div div div div div div div div div div div {
}

```

## prints {"mode":"copy"}: code

```
div div div div div div div div div div div {}
```
