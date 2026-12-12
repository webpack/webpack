## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,6|4,5] ident[6,7] right-square-bracket[7,8] comma[8,9] whitespace[9,10] left-square-bracket[10,11] whitespace[11,12] ident[12,13] delim[13,14] string[14,17|15,16] ident[17,18] right-square-bracket[18,19] comma[19,20] whitespace[20,21] left-square-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] delim[25,26] string[26,29|27,28] ident[29,30] right-square-bracket[30,31] comma[31,32] whitespace[32,33] left-square-bracket[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] delim[37,38] whitespace[38,39] string[39,42|40,41] ident[42,43] right-square-bracket[43,44] comma[44,45] whitespace[45,46] left-square-bracket[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] delim[50,51] whitespace[51,52] string[52,55|53,54] whitespace[55,56] ident[56,57] right-square-bracket[57,58] comma[58,59] whitespace[59,60] left-square-bracket[60,61] whitespace[61,62] ident[62,63] whitespace[63,64] delim[64,65] whitespace[65,66] string[66,69|67,68] whitespace[69,70] ident[70,71] whitespace[71,72] right-square-bracket[72,73] whitespace[73,74] left-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[74,76]
    prelude[0]: SimpleBlock[0,8] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,6] value="b" value[4,5]
      value[3]: Ident[6,7] value="i"
    prelude[1]: Comma[8,9] value=","
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: SimpleBlock[10,19] value="["
      value[0]: Whitespace[11,12] value=" "
      value[1]: Ident[12,13] value="a"
      value[2]: Delim[13,14] value="="
      value[3]: String[14,17] value="b" value[15,16]
      value[4]: Ident[17,18] value="i"
    prelude[4]: Comma[19,20] value=","
    prelude[5]: Whitespace[20,21] value=" "
    prelude[6]: SimpleBlock[21,31] value="["
      value[0]: Whitespace[22,23] value=" "
      value[1]: Ident[23,24] value="a"
      value[2]: Whitespace[24,25] value=" "
      value[3]: Delim[25,26] value="="
      value[4]: String[26,29] value="b" value[27,28]
      value[5]: Ident[29,30] value="i"
    prelude[7]: Comma[31,32] value=","
    prelude[8]: Whitespace[32,33] value=" "
    prelude[9]: SimpleBlock[33,44] value="["
      value[0]: Whitespace[34,35] value=" "
      value[1]: Ident[35,36] value="a"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Delim[37,38] value="="
      value[4]: Whitespace[38,39] value=" "
      value[5]: String[39,42] value="b" value[40,41]
      value[6]: Ident[42,43] value="i"
    prelude[10]: Comma[44,45] value=","
    prelude[11]: Whitespace[45,46] value=" "
    prelude[12]: SimpleBlock[46,58] value="["
      value[0]: Whitespace[47,48] value=" "
      value[1]: Ident[48,49] value="a"
      value[2]: Whitespace[49,50] value=" "
      value[3]: Delim[50,51] value="="
      value[4]: Whitespace[51,52] value=" "
      value[5]: String[52,55] value="b" value[53,54]
      value[6]: Whitespace[55,56] value=" "
      value[7]: Ident[56,57] value="i"
    prelude[13]: Comma[58,59] value=","
    prelude[14]: Whitespace[59,60] value=" "
    prelude[15]: SimpleBlock[60,73] value="["
      value[0]: Whitespace[61,62] value=" "
      value[1]: Ident[62,63] value="a"
      value[2]: Whitespace[63,64] value=" "
      value[3]: Delim[64,65] value="="
      value[4]: Whitespace[65,66] value=" "
      value[5]: String[66,69] value="b" value[67,68]
      value[6]: Whitespace[69,70] value=" "
      value[7]: Ident[70,71] value="i"
      value[8]: Whitespace[71,72] value=" "
    prelude[16]: Whitespace[73,74] value=" "
```

## prints {"mode":"beautify"}: code

```
[a="b"i], [a="b"i], [a ="b"i], [a = "b"i], [a = "b" i], [a = "b" i] {}
```

## prints {"mode":"copy"}: code

```
[a="b"i], [ a="b"i], [ a ="b"i], [ a = "b"i], [ a = "b" i], [ a = "b" i ] {}
```
