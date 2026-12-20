## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] delim[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] ident[14,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,28] whitespace[28,29] colon[29,30] function[30,37|30,36] delim[37,38] ident[38,43] right-parenthesis[43,44] comma[44,45] delim[45,46] ident[46,52] whitespace[52,53] colon[53,54] function[54,60|54,59] delim[60,61] ident[61,66] right-parenthesis[66,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,70] ident[70,75] colon[75,76] ident[76,80] semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] whitespace[83,84] delim[84,85] ident[85,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] delim[94,95] comma[95,96] delim[96,97] whitespace[97,98] delim[98,99] whitespace[99,100] left-curly-bracket[100,101] whitespace[101,102] ident[102,107] colon[107,108] ident[108,111] semicolon[111,112] whitespace[112,113] right-curly-bracket[113,114] whitespace[114,115] right-curly-bracket[115,116] whitespace[116,117] colon[117,118] function[118,122|118,121] delim[122,123] whitespace[123,124] ident[124,127] right-parenthesis[127,128] comma[128,129] colon[129,130] function[130,134|130,133] delim[134,135] whitespace[135,136] ident[136,139] right-parenthesis[139,140] whitespace[140,141] left-curly-bracket[141,142] right-curly-bracket[142,143] whitespace[143,144] at-keyword[144,154|145,154] whitespace[154,155] ident[155,159] whitespace[159,160] left-curly-bracket[160,161] whitespace[161,162] ident[162,166] comma[166,167] percentage[167,170|167,169]integer comma[170,171] ident[171,173] whitespace[173,174] left-curly-bracket[174,175] whitespace[175,176] ident[176,183] colon[183,184] number[184,185]integer semicolon[185,186] whitespace[186,187] right-curly-bracket[187,188] whitespace[188,189] right-curly-bracket[189,190] whitespace[190,191] delim[191,192] ident[192,205] comma[205,206] left-square-bracket[206,207] ident[207,217] delim[217,218] string[218,223|219,222] right-square-bracket[223,224] comma[224,225] colon[225,226] function[226,229|226,228] delim[229,230] ident[230,231] comma[231,232] delim[232,233] ident[233,234] right-parenthesis[234,235] whitespace[235,236] left-curly-bracket[236,237] whitespace[237,238] ident[238,243] colon[243,244] ident[244,247] semicolon[247,248] whitespace[248,249] right-curly-bracket[249,250] whitespace[250,251] end=251
```

## parses: tree

```
Stylesheet[0,251]
  rules[0]: QualifiedRule[0,20] block[6,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[21,83] block[68,83]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,28] value="module"
    prelude[2]: Whitespace[28,29] value=" "
    prelude[3]: Colon[29,30] value=":"
    prelude[4]: Function[30,44] name="global" name[30,36]
      value[0]: Delim[37,38] value="."
      value[1]: Ident[38,43] value="value"
    prelude[5]: Comma[44,45] value=","
    prelude[6]: Delim[45,46] value="."
    prelude[7]: Ident[46,52] value="module"
    prelude[8]: Whitespace[52,53] value=" "
    prelude[9]: Colon[53,54] value=":"
    prelude[10]: Function[54,67] name="local" name[54,59]
      value[0]: Delim[60,61] value="."
      value[1]: Ident[61,66] value="other"
    prelude[11]: Whitespace[67,68] value=" "
    declarations: Declaration[70,80] name="color" name[70,75] value[76,80]
      value: Ident[76,80] value="blue"
  rules[2]: QualifiedRule[84,116] block[92,116]
    prelude[0]: Delim[84,85] value="."
    prelude[1]: Ident[85,91] value="parent"
    prelude[2]: Whitespace[91,92] value=" "
    rules: QualifiedRule[94,114] block[100,114]
      prelude[0]: Delim[94,95] value="&"
      prelude[1]: Comma[95,96] value=","
      prelude[2]: Delim[96,97] value=">"
      prelude[3]: Whitespace[97,98] value=" "
      prelude[4]: Delim[98,99] value="*"
      prelude[5]: Whitespace[99,100] value=" "
      declarations: Declaration[102,111] name="color" name[102,107] value[108,111]
        value: Ident[108,111] value="red"
  rules[3]: QualifiedRule[117,143] block[141,143]
    prelude[0]: Colon[117,118] value=":"
    prelude[1]: Function[118,128] name="has" name[118,121]
      value[0]: Delim[122,123] value="+"
      value[1]: Whitespace[123,124] value=" "
      value[2]: Ident[124,127] value="img"
    prelude[2]: Comma[128,129] value=","
    prelude[3]: Colon[129,130] value=":"
    prelude[4]: Function[130,140] name="has" name[130,133]
      value[0]: Delim[134,135] value="+"
      value[1]: Whitespace[135,136] value=" "
      value[2]: Ident[136,139] value="img"
    prelude[5]: Whitespace[140,141] value=" "
  rules[4]: AtRule[144,190] name="keyframes" name[145,154] block[160,190]
    prelude[0]: Whitespace[154,155] value=" "
    prelude[1]: Ident[155,159] value="fade"
    prelude[2]: Whitespace[159,160] value=" "
    rules: QualifiedRule[162,188] block[174,188]
      prelude[0]: Ident[162,166] value="from"
      prelude[1]: Comma[166,167] value=","
      prelude[2]: Percentage[167,170] value=50 integer value[167,169]
      prelude[3]: Comma[170,171] value=","
      prelude[4]: Ident[171,173] value="to"
      prelude[5]: Whitespace[173,174] value=" "
      declarations: Declaration[176,185] name="opacity" name[176,183] value[184,185]
        value: Number[184,185] value=1 integer value[184,185]
  rules[5]: QualifiedRule[191,250] block[236,250]
    prelude[0]: Delim[191,192] value="."
    prelude[1]: Ident[192,205] value="escaped,name"
    prelude[2]: Comma[205,206] value=","
    prelude[3]: SimpleBlock[206,224] value="["
      value[0]: Ident[207,217] value="data-value"
      value[1]: Delim[217,218] value="="
      value[2]: String[218,223] value="a,b" value[219,222]
    prelude[4]: Comma[224,225] value=","
    prelude[5]: Colon[225,226] value=":"
    prelude[6]: Function[226,235] name="is" name[226,228]
      value[0]: Delim[229,230] value="."
      value[1]: Ident[230,231] value="a"
      value[2]: Comma[231,232] value=","
      value[3]: Delim[232,233] value="."
      value[4]: Ident[233,234] value="b"
    prelude[7]: Whitespace[235,236] value=" "
    declarations: Declaration[238,247] name="color" name[238,243] value[244,247]
      value: Ident[244,247] value="red"
```

## prints {"mode":"beautify"}: code

```
.a,
.b {
  color: red;
}
.module :global(.value),
.module :local(.other) {
  color: blue;
}
.parent {
  &,
  > * {
    color: red;
  }
}
:has(+ img),
:has(+ img) {
}
@keyframes fade {
  from,
  50%,
  to {
    opacity: 1;
  }
}
.escaped\,name,
[data-value="a,b"],
:is(.a, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a,.b{color:red}.module :global(.value),.module :local(.other){color:blue}.parent{&,>*{color:red}}@keyframes fade{0%,50%,to{opacity:1}}.escaped\,name,:is(.a,.b),[data-value="a,b"]{color:red}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
.a,
.b {
    color: red;
}
.module :global(.value),
.module :local(.other) {
    color: blue;
}
.parent {
    &,
    > * {
        color: red;
    }
}
:has(+ img),
:has(+ img) {
}
@keyframes fade {
    from,
    50%,
    to {
        opacity: 1;
    }
}
.escaped\,name,
[data-value="a,b"],
:is(.a, .b) {
    color: red;
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.a,.b{color:red}.module :global(.value),.module :local(.other){color:blue}.parent{&,>*{color:red}}@keyframes fade{0%,50%,to{opacity:1}}.escaped\,name,:is(.a,.b),[data-value="a,b"]{color:red}
```

## prints {"mode":"copy"}: code

```
.a,.b { color:red; }
.module :global(.value),.module :local(.other) { color:blue; }
.parent { &,> * { color:red; } }
:has(+ img),:has(+ img) {}
@keyframes fade { from,50%,to { opacity:1; } }
.escaped\,name,[data-value="a,b"],:is(.a,.b) { color:red; }

```
