## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,15|11,14] string[15,25|16,24] right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] at-keyword[28,38|29,38] whitespace[38,39] ident[39,40] whitespace[40,41] function[41,45|41,44] string[45,54|46,53] right-parenthesis[54,55] semicolon[55,56] whitespace[56,57] ident[57,58] delim[58,59] ident[59,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] delim[63,64] delim[64,65] whitespace[65,66] left-curly-bracket[66,67] whitespace[67,68] ident[68,73] colon[73,74] whitespace[74,75] ident[75,78] whitespace[78,79] right-curly-bracket[79,80] whitespace[80,81] right-curly-bracket[81,82] whitespace[82,83] delim[83,84] delim[84,85] ident[85,86] whitespace[86,87] left-curly-bracket[87,88] whitespace[88,89] delim[89,90] delim[90,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] colon[99,100] whitespace[100,101] ident[101,104] whitespace[104,105] right-curly-bracket[105,106] whitespace[106,107] right-curly-bracket[107,108] whitespace[108,109] delim[109,110] ident[110,111] whitespace[111,112] left-curly-bracket[112,113] whitespace[113,114] delim[114,115] ident[115,116] whitespace[116,117] delim[117,118] delim[118,119] whitespace[119,120] left-curly-bracket[120,121] whitespace[121,122] ident[122,127] colon[127,128] whitespace[128,129] ident[129,132] whitespace[132,133] right-curly-bracket[133,134] whitespace[134,135] right-curly-bracket[135,136] whitespace[136,137] ident[137,138] whitespace[138,139] left-curly-bracket[139,140] whitespace[140,141] delim[141,142] delim[142,143] whitespace[143,144] left-curly-bracket[144,145] whitespace[145,146] ident[146,151] colon[151,152] whitespace[152,153] ident[153,157] whitespace[157,158] right-curly-bracket[158,159] whitespace[159,160] right-curly-bracket[160,161] whitespace[161,162] end=162
```

## parses: tree

```
Stylesheet[0,162]
  rules[0]: AtRule[0,26] name="namespace" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,26] name="url" name[11,14]
      value: String[15,25] value="urn:html" value[16,24]
  rules[1]: AtRule[28,55] name="namespace" name[29,38]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,40] value="s"
    prelude[2]: Whitespace[40,41] value=" "
    prelude[3]: Function[41,55] name="url" name[41,44]
      value: String[45,54] value="urn:svg" value[46,53]
  rules[2]: QualifiedRule[57,82] block[61,82]
    prelude[0]: Ident[57,58] value="s"
    prelude[1]: Delim[58,59] value="|"
    prelude[2]: Ident[59,60] value="a"
    prelude[3]: Whitespace[60,61] value=" "
    rules: QualifiedRule[63,80] block[66,80]
      prelude[0]: Delim[63,64] value="*"
      prelude[1]: Delim[64,65] value="&"
      prelude[2]: Whitespace[65,66] value=" "
      declarations: Declaration[68,79] name="color" name[68,73] value[75,78]
        value: Ident[75,78] value="red"
  rules[3]: QualifiedRule[83,108] block[87,108]
    prelude[0]: Delim[83,84] value="*"
    prelude[1]: Delim[84,85] value="|"
    prelude[2]: Ident[85,86] value="a"
    prelude[3]: Whitespace[86,87] value=" "
    rules: QualifiedRule[89,106] block[92,106]
      prelude[0]: Delim[89,90] value="&"
      prelude[1]: Delim[90,91] value="*"
      prelude[2]: Whitespace[91,92] value=" "
      declarations: Declaration[94,105] name="color" name[94,99] value[101,104]
        value: Ident[101,104] value="red"
  rules[4]: QualifiedRule[109,136] block[112,136]
    prelude[0]: Delim[109,110] value="|"
    prelude[1]: Ident[110,111] value="a"
    prelude[2]: Whitespace[111,112] value=" "
    rules: QualifiedRule[114,134] block[120,134]
      prelude[0]: Delim[114,115] value="."
      prelude[1]: Ident[115,116] value="b"
      prelude[2]: Whitespace[116,117] value=" "
      prelude[3]: Delim[117,118] value="*"
      prelude[4]: Delim[118,119] value="&"
      prelude[5]: Whitespace[119,120] value=" "
      declarations: Declaration[122,133] name="color" name[122,127] value[129,132]
        value: Ident[129,132] value="red"
  rules[5]: QualifiedRule[137,161] block[139,161]
    prelude[0]: Ident[137,138] value="a"
    prelude[1]: Whitespace[138,139] value=" "
    rules: QualifiedRule[141,159] block[144,159]
      prelude[0]: Delim[141,142] value="*"
      prelude[1]: Delim[142,143] value="&"
      prelude[2]: Whitespace[143,144] value=" "
      declarations: Declaration[146,158] name="color" name[146,151] value[153,157]
        value: Ident[153,157] value="blue"
```

## prints {"mode":"beautify"}: code

```
@namespace url("urn:html");
@namespace s url("urn:svg");
s|a {
  *& {
    color: red;
  }
}
*|a {
  &* {
    color: red;
  }
}
|a {
  .b *& {
    color: red;
  }
}
a {
  *& {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@namespace url(urn:html);@namespace s url(urn:svg);s|a{*&{color:red}}*|a{&*{color:red}}|a{.b *&{color:red}}a{*&{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@namespace url(urn:html);@namespace s url(urn:svg);s|a{}:is(s|a){color:red}:is(*|a){color:red}.b :is(|a){color:red}a{color:blue}
```

## prints {"mode":"copy"}: code

```
@namespace url("urn:html");
@namespace s url("urn:svg");
s|a { *& { color: red } }
*|a { &* { color: red } }
|a { .b *& { color: red } }
a { *& { color: blue } }

```
