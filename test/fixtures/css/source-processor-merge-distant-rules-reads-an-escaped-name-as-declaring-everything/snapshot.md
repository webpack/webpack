## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,8] colon[8,9] whitespace[9,10] number[10,11]integer whitespace[11,12] right-curly-bracket[12,13] whitespace[13,14] delim[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,26] colon[26,27] whitespace[27,28] ident[28,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] delim[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,45] colon[45,46] whitespace[46,47] ident[47,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] delim[53,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,63] colon[63,64] whitespace[64,65] ident[65,68] whitespace[68,69] delim[69,70] ident[70,79] whitespace[79,80] right-curly-bracket[80,81] whitespace[81,82] delim[82,83] ident[83,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,90] colon[90,91] whitespace[91,92] number[92,93]integer whitespace[93,94] right-curly-bracket[94,95] whitespace[95,96] delim[96,97] ident[97,98] whitespace[98,99] left-curly-bracket[99,100] whitespace[100,101] ident[101,105] colon[105,106] whitespace[106,107] number[107,108]integer whitespace[108,109] right-curly-bracket[109,110] whitespace[110,111] delim[111,112] ident[112,113] whitespace[113,114] left-curly-bracket[114,115] whitespace[115,116] ident[116,121] colon[121,122] whitespace[122,123] ident[123,126] whitespace[126,127] delim[127,128] ident[128,137] whitespace[137,138] right-curly-bracket[138,139] whitespace[139,140] end=140
```

## parses: tree

```
Stylesheet[0,140]
  rules[0]: QualifiedRule[0,13] block[3,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,12] name="top" name[5,8] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
  rules[1]: QualifiedRule[14,34] block[17,34]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="b"
    prelude[2]: Whitespace[16,17] value=" "
    declarations: Declaration[19,33] name="color" name[19,26] value[28,32]
      value: Ident[28,32] value="blue"
  rules[2]: QualifiedRule[35,52] block[38,52]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="a"
    prelude[2]: Whitespace[37,38] value=" "
    declarations: Declaration[40,51] name="color" name[40,45] value[47,50]
      value: Ident[47,50] value="red"
  rules[3]: QualifiedRule[53,81] block[56,81]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,55] value="d"
    prelude[2]: Whitespace[55,56] value=" "
    declarations: Declaration[58,80] name="color" important name[58,63] value[65,68]
      value: Ident[65,68] value="red"
  rules[4]: QualifiedRule[82,95] block[85,95]
    prelude[0]: Delim[82,83] value="."
    prelude[1]: Ident[83,84] value="e"
    prelude[2]: Whitespace[84,85] value=" "
    declarations: Declaration[87,94] name="top" name[87,90] value[92,93]
      value: Number[92,93] value=0 integer value[92,93]
  rules[5]: QualifiedRule[96,110] block[99,110]
    prelude[0]: Delim[96,97] value="."
    prelude[1]: Ident[97,98] value="d"
    prelude[2]: Whitespace[98,99] value=" "
    declarations: Declaration[101,109] name="left" name[101,105] value[107,108]
      value: Number[107,108] value=0 integer value[107,108]
  rules[6]: QualifiedRule[111,139] block[114,139]
    prelude[0]: Delim[111,112] value="."
    prelude[1]: Ident[112,113] value="d"
    prelude[2]: Whitespace[113,114] value=" "
    declarations: Declaration[116,138] name="color" important name[116,121] value[123,126]
      value: Ident[123,126] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  top: 0;
}
.b {
  c\6flor: blue;
}
.a {
  color: red;
}
.d {
  color: red !important;
}
.e {
  top: 0;
}
.d {
  left: 0;
}
.d {
  color: red !important;
}

```

## prints {"mode":"minify"}: code

```
.a{top:0}.b{color:blue}.a{color:red}.d{color:red!important}.e{top:0}.d{color:red!important;left:0}
```

## prints {"mode":"minify","mergeDistantRules":true,"transforms":{"rewriteEscapes":false}}: code

```
.a{top:0}.b{c\6flor:blue}.a{color:red}.d{color:red!important;left:0}.e{top:0}.d{color:red!important}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a,.e{top:0}.b{color:blue}.a{color:red}.d{color:red!important}.d{color:red!important;left:0}
```

## prints {"mode":"copy"}: code

```
.a { top: 0 }
.b { c\6flor: blue }
.a { color: red }
.d { color: red !important }
.e { top: 0 }
.d { left: 0 }
.d { color: red !important }

```
