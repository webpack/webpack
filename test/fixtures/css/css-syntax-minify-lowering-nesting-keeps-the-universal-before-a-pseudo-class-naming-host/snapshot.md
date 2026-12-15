## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] colon[4,5] ident[5,9] comma[9,10] delim[10,11] ident[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] delim[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] right-curly-bracket[27,28] colon[28,29] function[29,35|29,34] colon[35,36] ident[36,40] right-parenthesis[40,41] left-curly-bracket[41,42] delim[42,43] delim[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] right-curly-bracket[55,56] colon[56,57] function[57,61|57,60] delim[61,62] ident[62,63] right-parenthesis[63,64] left-curly-bracket[64,65] delim[65,66] delim[66,67] left-curly-bracket[67,68] ident[68,73] colon[73,74] ident[74,77] right-curly-bracket[77,78] right-curly-bracket[78,79] delim[79,80] colon[80,81] function[81,84|81,83] colon[84,85] ident[85,89] comma[89,90] delim[90,91] ident[91,92] right-parenthesis[92,93] left-curly-bracket[93,94] ident[94,99] colon[99,100] ident[100,103] right-curly-bracket[103,104] delim[104,105] colon[105,106] function[106,110|106,109] delim[110,111] ident[111,112] right-parenthesis[112,113] left-curly-bracket[113,114] ident[114,119] colon[119,120] ident[120,123] right-curly-bracket[123,124] delim[124,125] colon[125,126] ident[126,131] colon[131,132] function[132,135|132,134] delim[135,136] ident[136,137] right-parenthesis[137,138] left-curly-bracket[138,139] ident[139,144] colon[144,145] ident[145,148] right-curly-bracket[148,149] delim[149,150] colon[150,151] ident[151,156] colon[156,157] colon[157,158] ident[158,162] left-curly-bracket[162,163] ident[163,168] colon[168,169] ident[169,172] right-curly-bracket[172,173] delim[173,174] colon[174,175] ident[175,180] colon[180,181] ident[181,185] left-curly-bracket[185,186] ident[186,191] colon[191,192] ident[192,195] right-curly-bracket[195,196] end=196
```

## parses: tree

```
Stylesheet[0,196]
  rules[0]: QualifiedRule[0,28] block[13,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="is" name[1,3]
      value[0]: Colon[4,5] value=":"
      value[1]: Ident[5,9] value="host"
      value[2]: Comma[9,10] value=","
      value[3]: Delim[10,11] value="."
      value[4]: Ident[11,12] value="a"
    rules: QualifiedRule[14,27] block[16,27]
      prelude[0]: Delim[14,15] value="*"
      prelude[1]: Delim[15,16] value="&"
      declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
  rules[1]: QualifiedRule[28,56] block[41,56]
    prelude[0]: Colon[28,29] value=":"
    prelude[1]: Function[29,41] name="where" name[29,34]
      value[0]: Colon[35,36] value=":"
      value[1]: Ident[36,40] value="HOST"
    rules: QualifiedRule[42,55] block[44,55]
      prelude[0]: Delim[42,43] value="&"
      prelude[1]: Delim[43,44] value="*"
      declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
        value: Ident[51,54] value="red"
  rules[2]: QualifiedRule[56,79] block[64,79]
    prelude[0]: Colon[56,57] value=":"
    prelude[1]: Function[57,64] name="not" name[57,60]
      value[0]: Delim[61,62] value="."
      value[1]: Ident[62,63] value="a"
    rules: QualifiedRule[65,78] block[67,78]
      prelude[0]: Delim[65,66] value="*"
      prelude[1]: Delim[66,67] value="&"
      declarations: Declaration[68,77] name="color" name[68,73] value[74,77]
        value: Ident[74,77] value="red"
  rules[3]: QualifiedRule[79,104] block[93,104]
    prelude[0]: Delim[79,80] value="*"
    prelude[1]: Colon[80,81] value=":"
    prelude[2]: Function[81,93] name="is" name[81,83]
      value[0]: Colon[84,85] value=":"
      value[1]: Ident[85,89] value="host"
      value[2]: Comma[89,90] value=","
      value[3]: Delim[90,91] value="."
      value[4]: Ident[91,92] value="b"
    declarations: Declaration[94,103] name="color" name[94,99] value[100,103]
      value: Ident[100,103] value="red"
  rules[4]: QualifiedRule[104,124] block[113,124]
    prelude[0]: Delim[104,105] value="*"
    prelude[1]: Colon[105,106] value=":"
    prelude[2]: Function[106,113] name="not" name[106,109]
      value[0]: Delim[110,111] value="."
      value[1]: Ident[111,112] value="b"
    declarations: Declaration[114,123] name="color" name[114,119] value[120,123]
      value: Ident[120,123] value="red"
  rules[5]: QualifiedRule[124,149] block[138,149]
    prelude[0]: Delim[124,125] value="*"
    prelude[1]: Colon[125,126] value=":"
    prelude[2]: Ident[126,131] value="hover"
    prelude[3]: Colon[131,132] value=":"
    prelude[4]: Function[132,138] name="is" name[132,134]
      value[0]: Delim[135,136] value="."
      value[1]: Ident[136,137] value="c"
    declarations: Declaration[139,148] name="color" name[139,144] value[145,148]
      value: Ident[145,148] value="red"
  rules[6]: QualifiedRule[149,173] block[162,173]
    prelude[0]: Delim[149,150] value="*"
    prelude[1]: Colon[150,151] value=":"
    prelude[2]: Ident[151,156] value="hover"
    prelude[3]: Colon[156,157] value=":"
    prelude[4]: Colon[157,158] value=":"
    prelude[5]: Ident[158,162] value="host"
    declarations: Declaration[163,172] name="color" name[163,168] value[169,172]
      value: Ident[169,172] value="red"
  rules[7]: QualifiedRule[173,196] block[185,196]
    prelude[0]: Delim[173,174] value="*"
    prelude[1]: Colon[174,175] value=":"
    prelude[2]: Ident[175,180] value="hover"
    prelude[3]: Colon[180,181] value=":"
    prelude[4]: Ident[181,185] value="host"
    declarations: Declaration[186,195] name="color" name[186,191] value[192,195]
      value: Ident[192,195] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(:host, .a) {
  *& {
    color: red;
  }
}
:where(:host) {
  &* {
    color: red;
  }
}
:not(.a) {
  *& {
    color: red;
  }
}
*:is(:host, .b) {
  color: red;
}
*:not(.b) {
  color: red;
}
*:hover:is(.c) {
  color: red;
}
*:hover::host {
  color: red;
}
*:hover:host {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(:host,.a){*&{color:red}}:where(:host){&*{color:red}}:not(.a){*&{color:red}}*:is(:host,.b){color:red}:not(.b){color:red}:hover.c{color:red}:hover::host{color:red}*:hover:host{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
*:is(:host,.a){color:red}*:where(:host){color:red}:not(.a){color:red}*:is(:host,.b){color:red}:not(.b){color:red}:hover.c{color:red}:hover::host{color:red}*:hover:host{color:red}
```

## prints {"mode":"copy"}: code

```
:is(:host,.a){*&{color:red}}:where(:HOST){&*{color:red}}:not(.a){*&{color:red}}*:is(:host,.b){color:red}*:not(.b){color:red}*:hover:is(.c){color:red}*:hover::host{color:red}*:hover:host{color:red}
```
