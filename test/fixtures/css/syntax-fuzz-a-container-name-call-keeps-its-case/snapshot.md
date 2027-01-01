## tokenizes: tokens

```
left-curly-bracket[0,1] right-curly-bracket[1,2] at-keyword[2,12|3,12] whitespace[12,13] function[13,15|13,14] right-parenthesis[15,16] ident[16,18] whitespace[18,19] left-parenthesis[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] right-parenthesis[22,23] comma[23,24] left-parenthesis[24,25] left-parenthesis[25,26] left-parenthesis[26,27] left-parenthesis[27,28] left-parenthesis[28,29] right-parenthesis[29,30] right-parenthesis[30,31] right-parenthesis[31,32] left-parenthesis[32,33] right-parenthesis[33,34] right-parenthesis[34,35] right-parenthesis[35,36] comma[36,37] left-parenthesis[37,38] left-parenthesis[38,39] left-parenthesis[39,40] right-parenthesis[40,41] right-parenthesis[41,42] left-parenthesis[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] right-parenthesis[45,46] left-parenthesis[46,47] left-curly-bracket[47,48] right-curly-bracket[48,49] right-parenthesis[49,50] left-parenthesis[50,51] right-parenthesis[51,52] right-parenthesis[52,53] comma[53,54] left-parenthesis[54,55] left-parenthesis[55,56] left-parenthesis[56,57] right-parenthesis[57,58] right-parenthesis[58,59] right-parenthesis[59,60] left-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,2] block[0,2]
  rules[1]: AtRule[2,61] name="container" name[3,12] block[60,61]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: Function[13,16] name="E" name[13,14]
    prelude[2]: Ident[16,18] value="or"
    prelude[3]: Whitespace[18,19] value=" "
    prelude[4]: SimpleBlock[19,23] value="("
      value: SimpleBlock[20,22] value="{"
    prelude[5]: Comma[23,24] value=","
    prelude[6]: SimpleBlock[24,36] value="("
      value: SimpleBlock[25,35] value="("
        value[0]: SimpleBlock[26,32] value="("
          value: SimpleBlock[27,31] value="("
            value: SimpleBlock[28,30] value="("
        value[1]: SimpleBlock[32,34] value="("
    prelude[7]: Comma[36,37] value=","
    prelude[8]: SimpleBlock[37,53] value="("
      value[0]: SimpleBlock[38,42] value="("
        value: SimpleBlock[39,41] value="("
      value[1]: SimpleBlock[42,46] value="("
        value: SimpleBlock[43,45] value="{"
      value[2]: SimpleBlock[46,50] value="("
        value: SimpleBlock[47,49] value="{"
      value[3]: SimpleBlock[50,52] value="("
    prelude[9]: Comma[53,54] value=","
    prelude[10]: SimpleBlock[54,60] value="("
      value: SimpleBlock[55,59] value="("
        value: SimpleBlock[56,58] value="("
```

## prints {"mode":"beautify"}: code

```
 {
}
@container E()or ({}),((((()))())),((())({})({})()),((())) {
}

```

## prints {"mode":"copy"}: code

```
{}@container E()or ({}),((((()))())),((())({})({})()),((())){
```
