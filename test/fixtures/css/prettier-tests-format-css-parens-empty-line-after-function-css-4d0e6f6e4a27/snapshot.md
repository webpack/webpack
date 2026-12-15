## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,15] colon[15,16] whitespace[16,17] function[17,25|17,24] whitespace[25,30] number[30,31]integer whitespace[31,32] function[32,37|32,36] percentage[37,41|37,40]integer whitespace[41,42] delim[42,43] whitespace[43,44] dimension[44,47|44,45|45,47]integer right-parenthesis[47,48] comma[48,49] whitespace[49,55] percentage[55,59|55,58]integer whitespace[59,60] percentage[60,64|60,63]integer whitespace[64,67] right-parenthesis[67,68] semicolon[68,69] whitespace[69,72] ident[72,82] colon[82,83] whitespace[83,84] function[84,100|84,99] whitespace[100,105] ident[105,107] whitespace[107,108] ident[108,113] comma[113,114] whitespace[114,120] function[120,125|120,124] number[125,126]integer comma[126,127] whitespace[127,128] number[128,129]integer comma[129,130] whitespace[130,131] number[131,132]integer comma[132,133] whitespace[133,134] number[134,137]number right-parenthesis[137,138] whitespace[138,139] function[139,144|139,143] percentage[144,147|144,146]integer whitespace[147,148] delim[148,149] whitespace[149,150] dimension[150,153|150,151|151,153]integer right-parenthesis[153,154] comma[154,155] whitespace[155,163] ident[163,174] whitespace[174,177] right-parenthesis[177,178] semicolon[178,179] whitespace[179,180] right-curly-bracket[180,181] whitespace[181,182] end=182
```

## parses: tree

```
Stylesheet[0,182]
  rules: QualifiedRule[0,181] block[2,181]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,68] name="clip-path" name[6,15] value[17,68]
      value: Function[17,68] name="polygon" name[17,24]
        value[0]: Whitespace[25,30] value="\n    "
        value[1]: Number[30,31] value=0 integer value[30,31]
        value[2]: Whitespace[31,32] value=" "
        value[3]: Function[32,48] name="calc" name[32,36]
          value[0]: Percentage[37,41] value=100 integer value[37,40]
          value[1]: Whitespace[41,42] value=" "
          value[2]: Delim[42,43] value="-"
          value[3]: Whitespace[43,44] value=" "
          value[4]: Dimension[44,47] name="px" value=1 integer name[45,47] value[44,45]
        value[4]: Comma[48,49] value=","
        value[5]: Whitespace[49,55] value="\n\n    "
        value[6]: Percentage[55,59] value=100 integer value[55,58]
        value[7]: Whitespace[59,60] value=" "
        value[8]: Percentage[60,64] value=100 integer value[60,63]
        value[9]: Whitespace[64,67] value="\n  "
    declarations[1]: Declaration[72,178] name="background" name[72,82] value[84,178]
      value: Function[84,178] name="linear-gradient" name[84,99]
        value[0]: Whitespace[100,105] value="\n    "
        value[1]: Ident[105,107] value="to"
        value[2]: Whitespace[107,108] value=" "
        value[3]: Ident[108,113] value="right"
        value[4]: Comma[113,114] value=","
        value[5]: Whitespace[114,120] value="\n\n    "
        value[6]: Function[120,138] name="rgba" name[120,124]
          value[0]: Number[125,126] value=0 integer value[125,126]
          value[1]: Comma[126,127] value=","
          value[2]: Whitespace[127,128] value=" "
          value[3]: Number[128,129] value=0 integer value[128,129]
          value[4]: Comma[129,130] value=","
          value[5]: Whitespace[130,131] value=" "
          value[6]: Number[131,132] value=0 integer value[131,132]
          value[7]: Comma[132,133] value=","
          value[8]: Whitespace[133,134] value=" "
          value[9]: Number[134,137] value=0.5 value[134,137]
        value[7]: Whitespace[138,139] value=" "
        value[8]: Function[139,154] name="calc" name[139,143]
          value[0]: Percentage[144,147] value=50 integer value[144,146]
          value[1]: Whitespace[147,148] value=" "
          value[2]: Delim[148,149] value="-"
          value[3]: Whitespace[149,150] value=" "
          value[4]: Dimension[150,153] name="px" value=1 integer name[151,153] value[150,151]
        value[9]: Comma[154,155] value=","
        value[10]: Whitespace[155,163] value="\n\n\n\n    "
        value[11]: Ident[163,174] value="transparent"
        value[12]: Whitespace[174,177] value="\n  "
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: polygon(
    0 calc(100% - 1px),

    100% 100%
  );
  background: linear-gradient(
    to right,

    rgba(0, 0, 0, 0.5) calc(50% - 1px),

    transparent
  );
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:polygon(0 calc(100% - 1px),100% 100%);background:linear-gradient(90deg,#00000080 calc(50% - 1px),#0000)}
```

## prints {"mode":"copy"}: code

```
a {
  clip-path: polygon(
    0 calc(100% - 1px),

    100% 100%
  );
  background: linear-gradient(
    to right,

    rgba(0, 0, 0, 0.5) calc(50% - 1px),



    transparent
  );
}

```
