## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] ident[21,22] colon[22,23] ident[23,24] right-parenthesis[24,25] whitespace[25,26] ident[26,28] whitespace[28,29] left-parenthesis[29,30] ident[30,31] colon[31,32] ident[32,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] at-keyword[42,51|43,51] whitespace[51,52] left-parenthesis[52,53] left-parenthesis[53,54] ident[54,55] colon[55,56] ident[56,57] right-parenthesis[57,58] right-parenthesis[58,59] whitespace[59,60] ident[60,63] whitespace[63,64] left-parenthesis[64,65] ident[65,66] colon[66,67] ident[67,68] right-parenthesis[68,69] whitespace[69,70] ident[70,72] whitespace[72,73] left-parenthesis[73,74] ident[74,75] colon[75,76] ident[76,77] right-parenthesis[77,78] left-curly-bracket[78,79] ident[79,80] left-curly-bracket[80,81] ident[81,82] colon[82,83] ident[83,84] right-curly-bracket[84,85] right-curly-bracket[85,86] at-keyword[86,92|87,92] whitespace[92,93] left-parenthesis[93,94] ident[94,95] right-parenthesis[95,96] whitespace[96,97] ident[97,100] whitespace[100,101] left-parenthesis[101,102] ident[102,103] right-parenthesis[103,104] whitespace[104,105] ident[105,107] whitespace[107,108] left-parenthesis[108,109] ident[109,110] right-parenthesis[110,111] left-curly-bracket[111,112] ident[112,113] left-curly-bracket[113,114] ident[114,115] colon[115,116] ident[116,117] right-curly-bracket[117,118] right-curly-bracket[118,119] end=119
```

## parses: tree

```
Stylesheet[0,119]
  rules[0]: AtRule[0,42] name="supports" name[1,9] block[34,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="and"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,25] value="("
      value[0]: Ident[21,22] value="a"
      value[1]: Colon[22,23] value=":"
      value[2]: Ident[23,24] value="b"
    prelude[6]: Whitespace[25,26] value=" "
    prelude[7]: Ident[26,28] value="or"
    prelude[8]: Whitespace[28,29] value=" "
    prelude[9]: SimpleBlock[29,34] value="("
      value[0]: Ident[30,31] value="c"
      value[1]: Colon[31,32] value=":"
      value[2]: Ident[32,33] value="d"
    rules: QualifiedRule[35,41] block[36,41]
      prelude: Ident[35,36] value="x"
      declarations: Declaration[37,40] name="y" name[37,38] value[39,40]
        value: Ident[39,40] value="z"
  rules[1]: AtRule[42,86] name="supports" name[43,51] block[78,86]
    prelude[0]: Whitespace[51,52] value=" "
    prelude[1]: SimpleBlock[52,59] value="("
      value: SimpleBlock[53,58] value="("
        value[0]: Ident[54,55] value="a"
        value[1]: Colon[55,56] value=":"
        value[2]: Ident[56,57] value="b"
    prelude[2]: Whitespace[59,60] value=" "
    prelude[3]: Ident[60,63] value="and"
    prelude[4]: Whitespace[63,64] value=" "
    prelude[5]: SimpleBlock[64,69] value="("
      value[0]: Ident[65,66] value="a"
      value[1]: Colon[66,67] value=":"
      value[2]: Ident[67,68] value="b"
    prelude[6]: Whitespace[69,70] value=" "
    prelude[7]: Ident[70,72] value="or"
    prelude[8]: Whitespace[72,73] value=" "
    prelude[9]: SimpleBlock[73,78] value="("
      value[0]: Ident[74,75] value="c"
      value[1]: Colon[75,76] value=":"
      value[2]: Ident[76,77] value="d"
    rules: QualifiedRule[79,85] block[80,85]
      prelude: Ident[79,80] value="x"
      declarations: Declaration[81,84] name="y" name[81,82] value[83,84]
        value: Ident[83,84] value="z"
  rules[2]: AtRule[86,119] name="media" name[87,92] block[111,119]
    prelude[0]: Whitespace[92,93] value=" "
    prelude[1]: SimpleBlock[93,96] value="("
      value: Ident[94,95] value="a"
    prelude[2]: Whitespace[96,97] value=" "
    prelude[3]: Ident[97,100] value="and"
    prelude[4]: Whitespace[100,101] value=" "
    prelude[5]: SimpleBlock[101,104] value="("
      value: Ident[102,103] value="a"
    prelude[6]: Whitespace[104,105] value=" "
    prelude[7]: Ident[105,107] value="or"
    prelude[8]: Whitespace[107,108] value=" "
    prelude[9]: SimpleBlock[108,111] value="("
      value: Ident[109,110] value="b"
    rules: QualifiedRule[112,118] block[113,118]
      prelude: Ident[112,113] value="x"
      declarations: Declaration[114,117] name="y" name[114,115] value[116,117]
        value: Ident[116,117] value="z"
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) and (a: b) or (c: d) {
  x {
    y: z;
  }
}
@supports ((a: b)) and (a: b) or (c: d) {
  x {
    y: z;
  }
}
@media (a) and (a) or (b) {
  x {
    y: z;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b) and (a:b) or (c:d){x{y:z}}@media (a) and (a) or (b){x{y:z}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b) and (a:b) or (c:d){x{y:z}}@supports ((a:b)) and (a:b) or (c:d){x{y:z}}@media (a) and (a) or (b){x{y:z}}
```
