## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="x" important name[2,3] value[4,5]
      value: Ident[4,5] value="y"
  rules[1]: QualifiedRule[18,36] block[31,36]
    prelude[0]: Ident[18,19] value="b"
    prelude[1]: Whitespace[19,20] value=" "
    prelude[2]: Ident[20,21] value="c"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,23] value="d"
    prelude[5]: Whitespace[23,24] value=" "
    prelude[6]: Ident[24,25] value="e"
    prelude[7]: Whitespace[25,26] value=" "
    prelude[8]: Ident[26,27] value="f"
    prelude[9]: Whitespace[27,28] value=" "
    prelude[10]: Ident[28,29] value="g"
    prelude[11]: Whitespace[29,30] value=" "
    prelude[12]: Ident[30,31] value="h"
    declarations: Declaration[32,35] name="z" name[32,33] value[34,35]
      value: Number[34,35] value=1 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  x: y !important;
}
b c d e f g h {
  z: 1;
}

```

## prints {"mode":"minify"}: code

```
a{x:y!important}b c d e f g h{z:1}
```

## prints {"mode":"copy"}: code

```
a{x:y !important} b c d e f g h{z:1}
```
