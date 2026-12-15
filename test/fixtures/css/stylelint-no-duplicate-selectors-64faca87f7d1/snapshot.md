## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] ident[6,7] right-parenthesis[7,8] comma[8,9] whitespace[9,10] colon[10,11] function[11,14|11,13] whitespace[14,15] ident[15,16] comma[16,17] ident[17,18] right-parenthesis[18,19] comma[19,20] whitespace[20,21] colon[21,22] function[22,25|22,24] whitespace[25,26] ident[26,27] whitespace[27,28] comma[28,29] ident[29,30] right-parenthesis[30,31] comma[31,32] whitespace[32,33] colon[33,34] function[34,37|34,36] whitespace[37,38] ident[38,39] whitespace[39,40] comma[40,41] whitespace[41,42] ident[42,43] right-parenthesis[43,44] comma[44,45] whitespace[45,46] colon[46,47] function[47,50|47,49] whitespace[50,51] ident[51,52] whitespace[52,53] comma[53,54] whitespace[54,55] ident[55,56] whitespace[56,57] right-parenthesis[57,58] whitespace[58,59] left-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[59,61]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Ident[6,7] value="b"
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Function[11,19] name="is" name[11,13]
      value[0]: Whitespace[14,15] value=" "
      value[1]: Ident[15,16] value="a"
      value[2]: Comma[16,17] value=","
      value[3]: Ident[17,18] value="b"
    prelude[6]: Comma[19,20] value=","
    prelude[7]: Whitespace[20,21] value=" "
    prelude[8]: Colon[21,22] value=":"
    prelude[9]: Function[22,31] name="is" name[22,24]
      value[0]: Whitespace[25,26] value=" "
      value[1]: Ident[26,27] value="a"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Comma[28,29] value=","
      value[4]: Ident[29,30] value="b"
    prelude[10]: Comma[31,32] value=","
    prelude[11]: Whitespace[32,33] value=" "
    prelude[12]: Colon[33,34] value=":"
    prelude[13]: Function[34,44] name="is" name[34,36]
      value[0]: Whitespace[37,38] value=" "
      value[1]: Ident[38,39] value="a"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Comma[40,41] value=","
      value[4]: Whitespace[41,42] value=" "
      value[5]: Ident[42,43] value="b"
    prelude[14]: Comma[44,45] value=","
    prelude[15]: Whitespace[45,46] value=" "
    prelude[16]: Colon[46,47] value=":"
    prelude[17]: Function[47,58] name="is" name[47,49]
      value[0]: Whitespace[50,51] value=" "
      value[1]: Ident[51,52] value="a"
      value[2]: Whitespace[52,53] value=" "
      value[3]: Comma[53,54] value=","
      value[4]: Whitespace[54,55] value=" "
      value[5]: Ident[55,56] value="b"
      value[6]: Whitespace[56,57] value=" "
    prelude[18]: Whitespace[58,59] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(a, b),
:is(a, b),
:is(a, b),
:is(a, b),
:is(a, b) {
}

```

## prints {"mode":"copy"}: code

```
:is(a,b), :is( a,b), :is( a ,b), :is( a , b), :is( a , b ) {}
```
