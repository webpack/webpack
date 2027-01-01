## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] whitespace[4,5] ident[5,6] right-square-bracket[6,7] comma[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] left-square-bracket[32,33] ident[33,34] delim[34,35] string[35,38|36,37] ident[38,39] right-square-bracket[39,40] comma[40,41] whitespace[41,42] ident[42,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,53] colon[53,54] whitespace[54,55] number[55,56]integer whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] whitespace[60,61] left-square-bracket[61,62] ident[62,63] delim[63,64] string[64,67|65,66] whitespace[67,68] ident[68,69] right-square-bracket[69,70] comma[70,71] whitespace[71,72] ident[72,73] whitespace[73,74] left-curly-bracket[74,75] whitespace[75,76] ident[76,77] whitespace[77,78] left-curly-bracket[78,79] whitespace[79,80] ident[80,84] colon[84,85] whitespace[85,86] number[86,87]integer whitespace[87,88] right-curly-bracket[88,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] left-square-bracket[92,93] ident[93,94] delim[94,95] ident[95,96] right-square-bracket[96,97] comma[97,98] whitespace[98,99] ident[99,100] whitespace[100,101] left-curly-bracket[101,102] whitespace[102,103] ident[103,104] whitespace[104,105] left-curly-bracket[105,106] whitespace[106,107] ident[107,112] colon[112,113] whitespace[113,114] number[114,115]integer whitespace[115,116] right-curly-bracket[116,117] whitespace[117,118] right-curly-bracket[118,119] whitespace[119,120] left-square-bracket[120,121] ident[121,122] right-square-bracket[122,123] comma[123,124] whitespace[124,125] ident[125,126] whitespace[126,127] left-curly-bracket[127,128] whitespace[128,129] ident[129,130] whitespace[130,131] left-curly-bracket[131,132] whitespace[132,133] ident[133,139] colon[139,140] whitespace[140,141] number[141,142]integer whitespace[142,143] right-curly-bracket[143,144] whitespace[144,145] right-curly-bracket[145,146] whitespace[146,147] end=147
```

## parses: tree

```
Stylesheet[0,147]
  rules[0]: QualifiedRule[0,31] block[11,31]
    prelude[0]: SimpleBlock[0,7] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: Ident[3,4] value="b"
      value[3]: Whitespace[4,5] value=" "
      value[4]: Ident[5,6] value="s"
    prelude[1]: Comma[7,8] value=","
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Ident[9,10] value="a"
    prelude[4]: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,29] block[15,29]
      prelude[0]: Ident[13,14] value="b"
      prelude[1]: Whitespace[14,15] value=" "
      declarations: Declaration[17,28] name="color" name[17,22] value[24,27]
        value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[32,60] block[44,60]
    prelude[0]: SimpleBlock[32,40] value="["
      value[0]: Ident[33,34] value="a"
      value[1]: Delim[34,35] value="="
      value[2]: String[35,38] value="b" value[36,37]
      value[3]: Ident[38,39] value="S"
    prelude[1]: Comma[40,41] value=","
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: Ident[42,43] value="a"
    prelude[4]: Whitespace[43,44] value=" "
    rules: QualifiedRule[46,58] block[48,58]
      prelude[0]: Ident[46,47] value="b"
      prelude[1]: Whitespace[47,48] value=" "
      declarations: Declaration[50,57] name="top" name[50,53] value[55,56]
        value: Number[55,56] value=0 integer value[55,56]
  rules[2]: QualifiedRule[61,91] block[74,91]
    prelude[0]: SimpleBlock[61,70] value="["
      value[0]: Ident[62,63] value="a"
      value[1]: Delim[63,64] value="="
      value[2]: String[64,67] value="b" value[65,66]
      value[3]: Whitespace[67,68] value=" "
      value[4]: Ident[68,69] value="i"
    prelude[1]: Comma[70,71] value=","
    prelude[2]: Whitespace[71,72] value=" "
    prelude[3]: Ident[72,73] value="a"
    prelude[4]: Whitespace[73,74] value=" "
    rules: QualifiedRule[76,89] block[78,89]
      prelude[0]: Ident[76,77] value="b"
      prelude[1]: Whitespace[77,78] value=" "
      declarations: Declaration[80,88] name="left" name[80,84] value[86,87]
        value: Number[86,87] value=0 integer value[86,87]
  rules[3]: QualifiedRule[92,119] block[101,119]
    prelude[0]: SimpleBlock[92,97] value="["
      value[0]: Ident[93,94] value="a"
      value[1]: Delim[94,95] value="="
      value[2]: Ident[95,96] value="s"
    prelude[1]: Comma[97,98] value=","
    prelude[2]: Whitespace[98,99] value=" "
    prelude[3]: Ident[99,100] value="a"
    prelude[4]: Whitespace[100,101] value=" "
    rules: QualifiedRule[103,117] block[105,117]
      prelude[0]: Ident[103,104] value="b"
      prelude[1]: Whitespace[104,105] value=" "
      declarations: Declaration[107,116] name="right" name[107,112] value[114,115]
        value: Number[114,115] value=0 integer value[114,115]
  rules[4]: QualifiedRule[120,146] block[127,146]
    prelude[0]: SimpleBlock[120,123] value="["
      value: Ident[121,122] value="s"
    prelude[1]: Comma[123,124] value=","
    prelude[2]: Whitespace[124,125] value=" "
    prelude[3]: Ident[125,126] value="a"
    prelude[4]: Whitespace[126,127] value=" "
    rules: QualifiedRule[129,144] block[131,144]
      prelude[0]: Ident[129,130] value="b"
      prelude[1]: Whitespace[130,131] value=" "
      declarations: Declaration[133,143] name="bottom" name[133,139] value[141,142]
        value: Number[141,142] value=0 integer value[141,142]
```

## prints {"mode":"beautify"}: code

```
[a="b" s],
a {
  b {
    color: red;
  }
}
[a="b" S],
a {
  b {
    top: 0;
  }
}
[a="b" i],
a {
  b {
    left: 0;
  }
}
[a="s"],
a {
  b {
    right: 0;
  }
}
[s],
a {
  b {
    bottom: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a,[a=b s]{b{color:red}}a,[a=b S]{b{top:0}}a,[a=b i]{b{left:0}}a,[a=s]{b{right:0}}a,[s]{b{bottom:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","safari 15.4"]}}: code

```
:not(:not([a=b s],a)) b{color:red}:not(:not([a=b S],a)) b{top:0}:is([a=b i],a) b{left:0}:is([a=s],a) b{right:0}:is([s],a) b{bottom:0}
```

## prints {"mode":"beautify","environment":{"browsers":["chrome 100","safari 15.4"]}}: code

```
:not(:not([a="b" s], a)) b {
  color: red;
}
:not(:not([a="b" S], a)) b {
  top: 0;
}
:is([a="b" i], a) b {
  left: 0;
}
:is([a="s"], a) b {
  right: 0;
}
:is([s], a) b {
  bottom: 0;
}

```

## prints {"mode":"copy"}: code

```
[a=b s], a { b { color: red } }
[a="b"S], a { b { top: 0 } }
[a="b" i], a { b { left: 0 } }
[a=s], a { b { right: 0 } }
[s], a { b { bottom: 0 } }

```
