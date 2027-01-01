## tokenizes: tokens

```
left-curly-bracket[0,1] right-curly-bracket[1,2] at-keyword[2,12|3,12] whitespace[12,13] function[13,19|13,18] ident[19,20] colon[20,21] ident[21,22] right-parenthesis[22,23] ident[23,25] whitespace[25,26] left-parenthesis[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] right-parenthesis[29,30] comma[30,31] left-parenthesis[31,32] left-parenthesis[32,33] left-parenthesis[33,34] left-parenthesis[34,35] left-parenthesis[35,36] right-parenthesis[36,37] right-parenthesis[37,38] right-parenthesis[38,39] left-parenthesis[39,40] right-parenthesis[40,41] right-parenthesis[41,42] right-parenthesis[42,43] comma[43,44] left-parenthesis[44,45] left-parenthesis[45,46] left-parenthesis[46,47] right-parenthesis[47,48] right-parenthesis[48,49] left-parenthesis[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] left-curly-bracket[52,53] right-curly-bracket[53,54] right-parenthesis[54,55] left-parenthesis[55,56] right-parenthesis[56,57] right-parenthesis[57,58] comma[58,59] left-parenthesis[59,60] left-parenthesis[60,61] left-parenthesis[61,62] right-parenthesis[62,63] right-parenthesis[63,64] right-parenthesis[64,65] left-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: QualifiedRule[0,2] block[0,2]
  rules[1]: AtRule[2,66] name="container" name[3,12] block[65,66]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: Function[13,23] name="STYLE" name[13,18]
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Ident[21,22] value="a"
    prelude[2]: Ident[23,25] value="or"
    prelude[3]: Whitespace[25,26] value=" "
    prelude[4]: SimpleBlock[26,30] value="("
      value: SimpleBlock[27,29] value="{"
    prelude[5]: Comma[30,31] value=","
    prelude[6]: SimpleBlock[31,43] value="("
      value: SimpleBlock[32,42] value="("
        value[0]: SimpleBlock[33,39] value="("
          value: SimpleBlock[34,38] value="("
            value: SimpleBlock[35,37] value="("
        value[1]: SimpleBlock[39,41] value="("
    prelude[7]: Comma[43,44] value=","
    prelude[8]: SimpleBlock[44,58] value="("
      value[0]: SimpleBlock[45,49] value="("
        value: SimpleBlock[46,48] value="("
      value[1]: SimpleBlock[49,55] value="("
        value[0]: SimpleBlock[50,52] value="{"
        value[1]: SimpleBlock[52,54] value="{"
      value[2]: SimpleBlock[55,57] value="("
    prelude[9]: Comma[58,59] value=","
    prelude[10]: SimpleBlock[59,65] value="("
      value: SimpleBlock[60,64] value="("
        value: SimpleBlock[61,63] value="("
```

## prints {"mode":"beautify"}: code

```
 {
}
@container style(a: a)or ({}),((((()))())),((())({}{})()),((())) {
}

```

## prints {"mode":"copy"}: code

```
{}@container STYLE(a:a)or ({}),((((()))())),((())({}{})()),((())){
```
