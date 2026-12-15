## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer whitespace[10,11] delim[11,12] ident[12,21] semicolon[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] number[30,31]integer whitespace[31,32] delim[32,33] ident[33,42] semicolon[42,43] whitespace[43,44] ident[44,50] colon[50,51] whitespace[51,52] number[52,53]integer whitespace[53,54] delim[54,55] ident[55,64] semicolon[64,65] whitespace[65,66] ident[66,70] colon[70,71] whitespace[71,72] number[72,73]integer semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="top" important name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[23,42] name="right" important name[23,28] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[2]: Declaration[44,64] name="bottom" important name[44,50] value[52,53]
      value: Number[52,53] value=0 integer value[52,53]
    declarations[3]: Declaration[66,73] name="left" name[66,70] value[72,73]
      value: Number[72,73] value=0 integer value[72,73]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0!important;right:0!important;bottom:0!important;left:0}
```

## prints {"mode":"copy"}: code

```
a { top: 0 !important; right: 0 !important; bottom: 0 !important; left: 0; }
```
