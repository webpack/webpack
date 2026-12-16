## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer delim[14,15] whitespace[15,16] delim[16,17] left-parenthesis[17,18] number[18,19]integer right-parenthesis[19,20] right-parenthesis[20,21] semicolon[21,22] ident[22,28] colon[28,29] function[29,34|29,33] number[34,35]integer delim[35,36] whitespace[36,37] delim[37,38] left-parenthesis[38,39] number[39,40]integer right-parenthesis[40,41] right-parenthesis[41,42] semicolon[42,43] ident[43,46] colon[46,47] function[47,52|47,51] left-parenthesis[52,53] number[53,54]integer right-parenthesis[54,55] delim[55,56] whitespace[56,57] delim[57,58] left-parenthesis[58,59] number[59,60]integer right-parenthesis[60,61] right-parenthesis[61,62] semicolon[62,63] ident[63,67] colon[67,68] function[68,73|68,72] left-parenthesis[73,74] number[74,75]integer right-parenthesis[75,76] delim[76,77] whitespace[77,78] delim[78,79] left-parenthesis[79,80] number[80,81]integer right-parenthesis[81,82] right-parenthesis[82,83] right-curly-bracket[83,84] whitespace[84,85] at-keyword[85,91|86,91] whitespace[91,92] ident[92,95] left-curly-bracket[95,96] ident[96,97] left-curly-bracket[97,98] ident[98,103] colon[103,104] function[104,109|104,108] number[109,110]integer delim[110,111] whitespace[111,112] delim[112,113] left-parenthesis[113,114] number[114,115]integer right-parenthesis[115,116] right-parenthesis[116,117] semicolon[117,118] ident[118,124] colon[124,125] function[125,130|125,129] number[130,131]integer delim[131,132] whitespace[132,133] delim[133,134] left-parenthesis[134,135] number[135,136]integer right-parenthesis[136,137] right-parenthesis[137,138] right-curly-bracket[138,139] right-curly-bracket[139,140] whitespace[140,141] end=141
```

## parses: tree

```
Stylesheet[0,141]
  rules[0]: QualifiedRule[0,84] block[1,84]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="func" name[8,12]
        value[0]: Number[13,14] value=1 integer value[13,14]
        value[1]: Delim[14,15] value="*"
        value[2]: Whitespace[15,16] value=" "
        value[3]: Delim[16,17] value="-"
        value[4]: SimpleBlock[17,20] value="("
          value: Number[18,19] value=2 integer value[18,19]
    declarations[1]: Declaration[22,42] name="height" name[22,28] value[29,42]
      value: Function[29,42] name="func" name[29,33]
        value[0]: Number[34,35] value=1 integer value[34,35]
        value[1]: Delim[35,36] value="*"
        value[2]: Whitespace[36,37] value=" "
        value[3]: Delim[37,38] value="+"
        value[4]: SimpleBlock[38,41] value="("
          value: Number[39,40] value=2 integer value[39,40]
    declarations[2]: Declaration[43,62] name="top" name[43,46] value[47,62]
      value: Function[47,62] name="func" name[47,51]
        value[0]: SimpleBlock[52,55] value="("
          value: Number[53,54] value=1 integer value[53,54]
        value[1]: Delim[55,56] value="*"
        value[2]: Whitespace[56,57] value=" "
        value[3]: Delim[57,58] value="-"
        value[4]: SimpleBlock[58,61] value="("
          value: Number[59,60] value=2 integer value[59,60]
    declarations[3]: Declaration[63,83] name="left" name[63,67] value[68,83]
      value: Function[68,83] name="func" name[68,72]
        value[0]: SimpleBlock[73,76] value="("
          value: Number[74,75] value=1 integer value[74,75]
        value[1]: Delim[76,77] value="*"
        value[2]: Whitespace[77,78] value=" "
        value[3]: Delim[78,79] value="+"
        value[4]: SimpleBlock[79,82] value="("
          value: Number[80,81] value=2 integer value[80,81]
  rules[1]: AtRule[85,140] name="media" name[86,91] block[95,140]
    prelude[0]: Whitespace[91,92] value=" "
    prelude[1]: Ident[92,95] value="all"
    rules: QualifiedRule[96,139] block[97,139]
      prelude: Ident[96,97] value="a"
      declarations[0]: Declaration[98,117] name="width" name[98,103] value[104,117]
        value: Function[104,117] name="func" name[104,108]
          value[0]: Number[109,110] value=1 integer value[109,110]
          value[1]: Delim[110,111] value="*"
          value[2]: Whitespace[111,112] value=" "
          value[3]: Delim[112,113] value="-"
          value[4]: SimpleBlock[113,116] value="("
            value: Number[114,115] value=2 integer value[114,115]
      declarations[1]: Declaration[118,138] name="height" name[118,124] value[125,138]
        value: Function[125,138] name="func" name[125,129]
          value[0]: Number[130,131] value=1 integer value[130,131]
          value[1]: Delim[131,132] value="*"
          value[2]: Whitespace[132,133] value=" "
          value[3]: Delim[133,134] value="+"
          value[4]: SimpleBlock[134,137] value="("
            value: Number[135,136] value=2 integer value[135,136]
```

## prints {"mode":"beautify"}: code

```
a {
  width: func(1 * -(2));
  height: func(1 * +(2));
  top: func((1) * -(2));
  left: func((1) * +(2));
}
@media all {
  a {
    width: func(1 * -(2));
    height: func(1 * +(2));
  }
}

```

## prints {"mode":"minify"}: code

```
a{width:func(1* -/**/(2));height:func(1* +(2));top:func((1)* -/**/(2));left:func((1)* +(2))}@media all{a{width:func(1* -/**/(2));height:func(1* +(2))}}
```

## prints {"mode":"copy"}: code

```
a{width:func(1* -(2));height:func(1* +(2));top:func((1)* -(2));left:func((1)* +(2))}
@media all{a{width:func(1* -(2));height:func(1* +(2))}}

```
