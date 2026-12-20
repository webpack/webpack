## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] ident[22,28] colon[28,29] whitespace[29,30] number[30,31]integer whitespace[31,32] delim[32,33] ident[33,42] semicolon[42,43] whitespace[43,44] ident[44,48] colon[48,49] whitespace[49,50] number[50,51]integer semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[12,20] name="right" name[12,17] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
    declarations[2]: Declaration[22,42] name="bottom" important name[22,28] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[3]: Declaration[44,51] name="left" name[44,48] value[50,51]
      value: Number[50,51] value=0 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  right: 0;
  bottom: 0 !important;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0;right:0;bottom:0!important;left:0}
```

## prints {"mode":"copy"}: code

```
a { top: 0; right: 0; bottom: 0 !important; left: 0; }
```
