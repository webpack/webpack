## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* whitespace[11,12] delim[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] delim[29,30] colon[30,31] ident[31,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,42] colon[42,43] whitespace[43,44] number[44,45]integer semicolon[45,46] whitespace[46,47] delim[47,48] ident[48,49] whitespace[49,50] delim[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,58] colon[58,59] whitespace[59,60] number[60,61]integer semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] at-keyword[67,73|68,73] whitespace[73,74] ident[74,79] whitespace[79,80] left-curly-bracket[80,81] whitespace[81,82] delim[82,83] ident[83,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,90] colon[90,91] whitespace[91,92] number[92,93]integer semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] whitespace[96,97] right-curly-bracket[97,98] whitespace[98,99] ident[99,104] colon[104,105] whitespace[105,106] ident[106,109] semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] whitespace[112,113] delim[113,114] ident[114,118] whitespace[118,119] left-curly-bracket[119,120] whitespace[120,121] ident[121,124] colon[124,125] whitespace[125,126] number[126,127]integer semicolon[127,128] whitespace[128,129] right-curly-bracket[129,130] whitespace[130,131] comment[131,143|133,141|131,133]/* whitespace[143,144] delim[144,145] ident[145,146] whitespace[146,147] left-curly-bracket[147,148] whitespace[148,149] delim[149,150] ident[150,151] whitespace[151,152] left-curly-bracket[152,153] whitespace[153,154] ident[154,157] colon[157,158] whitespace[158,159] number[159,160]integer semicolon[160,161] whitespace[161,162] right-curly-bracket[162,163] whitespace[163,164] right-curly-bracket[164,165] whitespace[165,166] end=166
```

## parses: tree

```
Stylesheet[11,166]
  rules[0]: QualifiedRule[12,112] block[15,112]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,14] value="a"
    prelude[2]: Whitespace[14,15] value=" "
    declarations[0]: Declaration[17,27] name="color" name[17,22] value[24,27]
      value: Ident[24,27] value="red"
    declarations[1]: Declaration[99,109] name="color" name[99,104] value[106,109]
      value: Ident[106,109] value="tan"
    rules[0]: QualifiedRule[29,66] block[37,66]
      prelude[0]: Delim[29,30] value="&"
      prelude[1]: Colon[30,31] value=":"
      prelude[2]: Ident[31,36] value="hover"
      prelude[3]: Whitespace[36,37] value=" "
      declarations: Declaration[39,45] name="top" name[39,42] value[44,45]
        value: Number[44,45] value=0 integer value[44,45]
      rules: QualifiedRule[47,64] block[52,64]
        prelude[0]: Delim[47,48] value="."
        prelude[1]: Ident[48,49] value="q"
        prelude[2]: Whitespace[49,50] value=" "
        prelude[3]: Delim[50,51] value="&"
        prelude[4]: Whitespace[51,52] value=" "
        declarations: Declaration[54,61] name="left" name[54,58] value[60,61]
          value: Number[60,61] value=0 integer value[60,61]
    rules[1]: AtRule[67,98] name="media" name[68,73] block[80,98]
      prelude[0]: Whitespace[73,74] value=" "
      prelude[1]: Ident[74,79] value="print"
      prelude[2]: Whitespace[79,80] value=" "
      rules: QualifiedRule[82,96] block[85,96]
        prelude[0]: Delim[82,83] value="."
        prelude[1]: Ident[83,84] value="r"
        prelude[2]: Whitespace[84,85] value=" "
        declarations: Declaration[87,93] name="top" name[87,90] value[92,93]
          value: Number[92,93] value=0 integer value[92,93]
  rules[1]: QualifiedRule[113,130] block[119,130]
    prelude[0]: Delim[113,114] value="."
    prelude[1]: Ident[114,118] value="flat"
    prelude[2]: Whitespace[118,119] value=" "
    declarations: Declaration[121,127] name="top" name[121,124] value[126,127]
      value: Number[126,127] value=0 integer value[126,127]
  rules[2]: QualifiedRule[144,165] block[147,165]
    prelude[0]: Delim[144,145] value="."
    prelude[1]: Ident[145,146] value="w"
    prelude[2]: Whitespace[146,147] value=" "
    rules: QualifiedRule[149,163] block[152,163]
      prelude[0]: Delim[149,150] value="."
      prelude[1]: Ident[150,151] value="z"
      prelude[2]: Whitespace[151,152] value=" "
      declarations: Declaration[154,160] name="top" name[154,157] value[159,160]
        value: Number[159,160] value=0 integer value[159,160]
```

## prints {"mode":"beautify"}: code

```
/*! kept */
.a {
  color: red;
  &:hover {
    top: 0;
    .q & {
      left: 0;
    }
  }
  @media print {
    .r {
      top: 0;
    }
  }
  color: tan;
}
.flat {
  top: 0;
} /*! after */
.w {
  .z {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
/*! kept */.a{color:red;&:hover{top:0;.q &{left:0}}@media print{.r{top:0}}color:tan}.flat{top:0}/*! after */.w{.z{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"visit":{"fixture":"editRules"}}: code

```
/*! kept */.a:hover{top:0}.n .a:hover{top:1px}.a{color:tan}.k .l{top:0}/*! after */.w .z{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"visit":{"fixture":"editRules"}}: visits

```
.a { color: red; &:hover { top: 0; .q & { left: 0; } } @media print { .r { top: 0; } } color: tan; }
&:hover { top: 0; .q & { left: 0; } }
.q & { left: 0; }
.n &{top:1px}
.r { top: 0; }
.flat { top: 0; }
.k{.l{top:0}}
.l{top:0}
.w { .z { top: 0; } }
.z { top: 0; }
```

## prints {"mode":"beautify","environment":{"browsers":["chrome 100"]},"visit":{"fixture":"editRules"}}: code

```
/*! kept */
.a {
  color: red;
}
.a:hover {
  top: 0;
}
.n .a:hover {
  top: 1px;
}
@media print {
}
.a {
  color: tan;
}
.k .l {
  top: 0;
}
/*! after */
.w .z {
  top: 0;
}

```

## prints {"mode":"beautify","environment":{"browsers":["chrome 100"]},"visit":{"fixture":"editRules"}}: visits

```
.a { color: red; &:hover { top: 0; .q & { left: 0; } } @media print { .r { top: 0; } } color: tan; }
&:hover { top: 0; .q & { left: 0; } }
.q & { left: 0; }
.n &{top:1px}
.r { top: 0; }
.flat { top: 0; }
.k{.l{top:0}}
.l{top:0}
.w { .z { top: 0; } }
.z { top: 0; }
```

## prints {"mode":"copy"}: code

```
/*! kept */ .a { color: red; &:hover { top: 0; .q & { left: 0; } } @media print { .r { top: 0; } } color: tan; } .flat { top: 0; } /*! after */ .w { .z { top: 0; } }

```
