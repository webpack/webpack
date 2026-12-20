## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,25] colon[25,26] whitespace[26,27] dimension[27,32|27,30|30,32]integer right-parenthesis[32,33] comma[33,34] whitespace[34,35] ident[35,39] whitespace[39,40] ident[40,46] comma[46,47] whitespace[47,48] left-parenthesis[48,49] dimension[49,54|49,52|52,54]integer whitespace[54,55] delim[55,56] whitespace[56,57] ident[57,62] right-parenthesis[62,63] whitespace[63,64] ident[64,67] whitespace[67,68] left-parenthesis[68,69] left-parenthesis[69,70] ident[70,73] colon[73,74] whitespace[74,75] number[75,76]integer delim[76,77] number[77,78]integer right-parenthesis[78,79] whitespace[79,80] ident[80,82] whitespace[82,83] left-parenthesis[83,84] dimension[84,89|84,87|87,89]integer whitespace[89,90] delim[90,91] whitespace[91,92] ident[92,97] whitespace[97,98] delim[98,99] whitespace[99,100] dimension[100,105|100,103|103,105]integer right-parenthesis[105,106] right-parenthesis[106,107] whitespace[107,108] left-curly-bracket[108,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules: AtRule[0,110] name="media" name[1,6] block[108,110]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="and"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,33] value="("
      value[0]: Ident[16,25] value="min-width"
      value[1]: Colon[25,26] value=":"
      value[2]: Whitespace[26,27] value=" "
      value[3]: Dimension[27,32] name="px" value=500 integer name[30,32] value[27,30]
    prelude[6]: Comma[33,34] value=","
    prelude[7]: Whitespace[34,35] value=" "
    prelude[8]: Ident[35,39] value="only"
    prelude[9]: Whitespace[39,40] value=" "
    prelude[10]: Ident[40,46] value="screen"
    prelude[11]: Comma[46,47] value=","
    prelude[12]: Whitespace[47,48] value=" "
    prelude[13]: SimpleBlock[48,63] value="("
      value[0]: Dimension[49,54] name="px" value=200 integer name[52,54] value[49,52]
      value[1]: Whitespace[54,55] value=" "
      value[2]: Delim[55,56] value="<"
      value[3]: Whitespace[56,57] value=" "
      value[4]: Ident[57,62] value="width"
    prelude[14]: Whitespace[63,64] value=" "
    prelude[15]: Ident[64,67] value="and"
    prelude[16]: Whitespace[67,68] value=" "
    prelude[17]: SimpleBlock[68,107] value="("
      value[0]: SimpleBlock[69,79] value="("
        value[0]: Ident[70,73] value="foo"
        value[1]: Colon[73,74] value=":"
        value[2]: Whitespace[74,75] value=" "
        value[3]: Number[75,76] value=1 integer value[75,76]
        value[4]: Delim[76,77] value="/"
        value[5]: Number[77,78] value=2 integer value[77,78]
      value[1]: Whitespace[79,80] value=" "
      value[2]: Ident[80,82] value="or"
      value[3]: Whitespace[82,83] value=" "
      value[4]: SimpleBlock[83,106] value="("
        value[0]: Dimension[84,89] name="px" value=100 integer name[87,89] value[84,87]
        value[1]: Whitespace[89,90] value=" "
        value[2]: Delim[90,91] value=">"
        value[3]: Whitespace[91,92] value=" "
        value[4]: Ident[92,97] value="width"
        value[5]: Whitespace[97,98] value=" "
        value[6]: Delim[98,99] value=">"
        value[7]: Whitespace[99,100] value=" "
        value[8]: Dimension[100,105] name="px" value=200 integer name[103,105] value[100,103]
    prelude[18]: Whitespace[107,108] value=" "
```

## prints {"mode":"beautify"}: code

```
@media all and (min-width: 500px),
  only screen,
  (200px < width) and ((foo: 1/2) or (100px > width > 200px)) {
}

```

## prints {"mode":"copy"}: code

```
@media all and (min-width: 500px), only screen, (200px < width) and ((foo: 1/2) or (100px > width > 200px)) {}
```
