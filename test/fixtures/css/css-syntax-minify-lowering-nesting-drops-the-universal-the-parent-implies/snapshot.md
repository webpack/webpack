## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] delim[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] right-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] whitespace[21,22] delim[22,23] delim[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] colon[39,40] function[40,43|40,42] delim[43,44] delim[44,45] right-parenthesis[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] right-curly-bracket[57,58] ident[58,61] left-curly-bracket[61,62] delim[62,63] delim[63,64] left-curly-bracket[64,65] ident[65,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] right-curly-bracket[75,76] colon[76,77] ident[77,81] left-curly-bracket[81,82] delim[82,83] delim[83,84] left-curly-bracket[84,85] ident[85,90] colon[90,91] ident[91,94] right-curly-bracket[94,95] right-curly-bracket[95,96] delim[96,97] ident[97,98] comma[98,99] delim[99,100] ident[100,101] left-curly-bracket[101,102] delim[102,103] delim[103,104] left-curly-bracket[104,105] ident[105,110] colon[110,111] ident[111,114] right-curly-bracket[114,115] right-curly-bracket[115,116] delim[116,117] ident[117,118] left-curly-bracket[118,119] ident[119,121] delim[121,122] delim[122,123] delim[123,124] left-curly-bracket[124,125] ident[125,130] colon[130,131] ident[131,134] right-curly-bracket[134,135] right-curly-bracket[135,136] delim[136,137] ident[137,138] left-curly-bracket[138,139] delim[139,140] number[140,142]integer comma[142,143] delim[143,144] url[144,150|148,149] left-curly-bracket[150,151] ident[151,156] colon[156,157] ident[157,160] right-curly-bracket[160,161] right-curly-bracket[161,162] left-curly-bracket[162,163] delim[163,164] delim[164,165] left-curly-bracket[165,166] ident[166,171] colon[171,172] ident[172,175] right-curly-bracket[175,176] right-curly-bracket[176,177] end=177
```

## parses: tree

```
Stylesheet[0,177]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,16] block[5,16]
      prelude[0]: Delim[3,4] value="*"
      prelude[1]: Delim[4,5] value="&"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[17,36] block[19,36]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="b"
    rules: QualifiedRule[20,35] block[24,35]
      prelude[0]: Ident[20,21] value="a"
      prelude[1]: Whitespace[21,22] value=" "
      prelude[2]: Delim[22,23] value="*"
      prelude[3]: Delim[23,24] value="&"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
  rules[2]: QualifiedRule[36,58] block[38,58]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,38] value="c"
    rules: QualifiedRule[39,57] block[46,57]
      prelude[0]: Colon[39,40] value=":"
      prelude[1]: Function[40,46] name="is" name[40,42]
        value[0]: Delim[43,44] value="*"
        value[1]: Delim[44,45] value="&"
      declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
        value: Ident[53,56] value="red"
  rules[3]: QualifiedRule[58,76] block[61,76]
    prelude: Ident[58,61] value="div"
    rules: QualifiedRule[62,75] block[64,75]
      prelude[0]: Delim[62,63] value="&"
      prelude[1]: Delim[63,64] value="*"
      declarations: Declaration[65,74] name="color" name[65,70] value[71,74]
        value: Ident[71,74] value="red"
  rules[4]: QualifiedRule[76,96] block[81,96]
    prelude[0]: Colon[76,77] value=":"
    prelude[1]: Ident[77,81] value="host"
    rules: QualifiedRule[82,95] block[84,95]
      prelude[0]: Delim[82,83] value="&"
      prelude[1]: Delim[83,84] value="*"
      declarations: Declaration[85,94] name="color" name[85,90] value[91,94]
        value: Ident[91,94] value="red"
  rules[5]: QualifiedRule[96,116] block[101,116]
    prelude[0]: Delim[96,97] value="."
    prelude[1]: Ident[97,98] value="d"
    prelude[2]: Comma[98,99] value=","
    prelude[3]: Delim[99,100] value="."
    prelude[4]: Ident[100,101] value="e"
    rules: QualifiedRule[102,115] block[104,115]
      prelude[0]: Delim[102,103] value="&"
      prelude[1]: Delim[103,104] value="*"
      declarations: Declaration[105,114] name="color" name[105,110] value[111,114]
        value: Ident[111,114] value="red"
  rules[6]: QualifiedRule[116,136] block[118,136]
    prelude[0]: Delim[116,117] value="."
    prelude[1]: Ident[117,118] value="f"
    rules: QualifiedRule[119,135] block[124,135]
      prelude[0]: Ident[119,121] value="ns"
      prelude[1]: Delim[121,122] value="|"
      prelude[2]: Delim[122,123] value="*"
      prelude[3]: Delim[123,124] value="&"
      declarations: Declaration[125,134] name="color" name[125,130] value[131,134]
        value: Ident[131,134] value="red"
  rules[7]: QualifiedRule[136,162] block[138,162]
    prelude[0]: Delim[136,137] value="."
    prelude[1]: Ident[137,138] value="g"
    rules: QualifiedRule[139,161] block[150,161]
      prelude[0]: Delim[139,140] value="&"
      prelude[1]: Number[140,142] value=-1 integer value[140,142]
      prelude[2]: Comma[142,143] value=","
      prelude[3]: Delim[143,144] value="&"
      prelude[4]: Url[144,150] value="x" value[148,149]
      declarations: Declaration[151,160] name="color" name[151,156] value[157,160]
        value: Ident[157,160] value="red"
  rules[8]: QualifiedRule[162,177] block[162,177]
    rules: QualifiedRule[163,176] block[165,176]
      prelude[0]: Delim[163,164] value="&"
      prelude[1]: Delim[164,165] value="*"
      declarations: Declaration[166,175] name="color" name[166,171] value[172,175]
        value: Ident[172,175] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  *& {
    color: red;
  }
}
.b {
  a *& {
    color: red;
  }
}
.c {
  :is(*&) {
    color: red;
  }
}
div {
  &* {
    color: red;
  }
}
:host {
  &* {
    color: red;
  }
}
.d,
.e {
  &* {
    color: red;
  }
}
.f {
  ns|*& {
    color: red;
  }
}
.g {
  &-1,
  &url(x) {
    color: red;
  }
}
 {
  &* {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{*&{color:red}}.b{a *&{color:red}}.c{*&{color:red}}div{&*{color:red}}:host{&*{color:red}}.d,.e{&*{color:red}}.f{ns|*&{color:red}}.g{&-1,&url(x){color:red}}{&*{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{*&{color:red}}.b{a *&{color:red}}.c{:is(*&){color:red}}div{&*{color:red}}:host{&*{color:red}}.d,.e{&*{color:red}}.f{ns|*&{color:red}}.g{&-1,&url(x){color:red}}{&*{color:red}}
```
