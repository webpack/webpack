## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,4] delim[4,5] ident[5,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] ident[14,15] left-square-bracket[15,16] ident[16,18] delim[18,19] string[19,25|20,24] right-square-bracket[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] ident[30,31] left-square-bracket[31,32] ident[32,34] delim[34,35] string[35,41|36,40] right-square-bracket[41,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] whitespace[45,46] ident[46,47] left-square-bracket[47,48] ident[48,50] delim[50,51] function[51,56|51,55] string[56,61|57,60] right-parenthesis[61,62] right-square-bracket[62,63] whitespace[63,64] left-curly-bracket[64,65] right-curly-bracket[65,66] whitespace[66,67] ident[67,68] left-square-bracket[68,69] ident[69,74] delim[74,75] string[75,89|76,88] right-square-bracket[89,90] left-curly-bracket[90,91] right-curly-bracket[91,92] whitespace[92,93] ident[93,94] left-square-bracket[94,95] ident[95,99] delim[99,100] delim[100,101] string[101,105|102,104] right-square-bracket[105,106] whitespace[106,107] left-curly-bracket[107,108] right-curly-bracket[108,109] whitespace[109,110] ident[110,111] left-square-bracket[111,112] ident[112,116] delim[116,117] delim[117,118] string[118,122|119,121] right-square-bracket[122,123] whitespace[123,124] left-curly-bracket[124,125] right-curly-bracket[125,126] whitespace[126,127] ident[127,128] left-square-bracket[128,129] ident[129,133] delim[133,134] string[134,154|135,153] right-square-bracket[154,155] whitespace[155,156] left-curly-bracket[156,157] right-curly-bracket[157,158] whitespace[158,159] ident[159,164] colon[164,165] function[165,169|165,168] left-square-bracket[169,170] ident[170,174] delim[174,175] string[175,182|176,181] right-square-bracket[182,183] right-parenthesis[183,184] colon[184,185] function[185,189|185,188] left-square-bracket[189,190] ident[190,194] delim[194,195] string[195,205|196,204] right-square-bracket[205,206] right-parenthesis[206,207] whitespace[207,208] left-curly-bracket[208,209] right-curly-bracket[209,210] whitespace[210,211] ident[211,216] colon[216,217] function[217,221|217,220] left-square-bracket[221,222] ident[222,226] delim[226,227] string[227,234|228,233] right-square-bracket[234,235] comma[235,236] whitespace[236,237] left-square-bracket[237,238] ident[238,242] delim[242,243] string[243,253|244,252] right-square-bracket[253,254] right-parenthesis[254,255] whitespace[255,256] left-curly-bracket[256,257] right-curly-bracket[257,258] whitespace[258,259] ident[259,266] colon[266,267] function[267,271|267,270] colon[271,272] function[272,276|272,275] left-square-bracket[276,277] ident[277,281] delim[281,282] string[282,289|283,288] right-square-bracket[289,290] comma[290,291] whitespace[291,292] left-square-bracket[292,293] ident[293,297] delim[297,298] string[298,308|299,307] right-square-bracket[308,309] right-parenthesis[309,310] right-parenthesis[310,311] whitespace[311,312] left-curly-bracket[312,313] right-curly-bracket[313,314] whitespace[314,315] end=315
```

## parses: tree

```
Stylesheet[0,315]
  rules[0]: QualifiedRule[0,13] block[11,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,10] value="["
      value[0]: Ident[2,4] value="id"
      value[1]: Delim[4,5] value="="
      value[2]: Ident[5,9] value="test"
    prelude[2]: Whitespace[10,11] value=" "
  rules[1]: QualifiedRule[14,29] block[27,29]
    prelude[0]: Ident[14,15] value="a"
    prelude[1]: SimpleBlock[15,26] value="["
      value[0]: Ident[16,18] value="id"
      value[1]: Delim[18,19] value="="
      value[2]: String[19,25] value="test" value[20,24]
    prelude[2]: Whitespace[26,27] value=" "
  rules[2]: QualifiedRule[30,45] block[43,45]
    prelude[0]: Ident[30,31] value="a"
    prelude[1]: SimpleBlock[31,42] value="["
      value[0]: Ident[32,34] value="id"
      value[1]: Delim[34,35] value="="
      value[2]: String[35,41] value="test" value[36,40]
    prelude[2]: Whitespace[42,43] value=" "
  rules[3]: QualifiedRule[46,66] block[64,66]
    prelude[0]: Ident[46,47] value="a"
    prelude[1]: SimpleBlock[47,63] value="["
      value[0]: Ident[48,50] value="id"
      value[1]: Delim[50,51] value="="
      value[2]: Function[51,62] name="func" name[51,55]
        value: String[56,61] value="foo" value[57,60]
    prelude[2]: Whitespace[63,64] value=" "
  rules[4]: QualifiedRule[67,92] block[90,92]
    prelude[0]: Ident[67,68] value="a"
    prelude[1]: SimpleBlock[68,90] value="["
      value[0]: Ident[69,74] value="class"
      value[1]: Delim[74,75] value="="
      value[2]: String[75,89] value="(╯°□°）╯︵ ┻━┻" value[76,88]
  rules[5]: QualifiedRule[93,109] block[107,109]
    prelude[0]: Ident[93,94] value="a"
    prelude[1]: SimpleBlock[94,106] value="["
      value[0]: Ident[95,99] value="href"
      value[1]: Delim[99,100] value="^"
      value[2]: Delim[100,101] value="="
      value[3]: String[101,105] value="//" value[102,104]
    prelude[2]: Whitespace[106,107] value=" "
  rules[6]: QualifiedRule[110,126] block[124,126]
    prelude[0]: Ident[110,111] value="a"
    prelude[1]: SimpleBlock[111,123] value="["
      value[0]: Ident[112,116] value="href"
      value[1]: Delim[116,117] value="$"
      value[2]: Delim[117,118] value="="
      value[3]: String[118,122] value="/*" value[119,121]
    prelude[2]: Whitespace[123,124] value=" "
  rules[7]: QualifiedRule[127,158] block[156,158]
    prelude[0]: Ident[127,128] value="a"
    prelude[1]: SimpleBlock[128,155] value="["
      value[0]: Ident[129,133] value="href"
      value[1]: Delim[133,134] value="="
      value[2]: String[134,154] value="http://example.com" value[135,153]
    prelude[2]: Whitespace[155,156] value=" "
  rules[8]: QualifiedRule[159,210] block[208,210]
    prelude[0]: Ident[159,164] value="input"
    prelude[1]: Colon[164,165] value=":"
    prelude[2]: Function[165,184] name="not" name[165,168]
      value: SimpleBlock[169,183] value="["
        value[0]: Ident[170,174] value="type"
        value[1]: Delim[174,175] value="="
        value[2]: String[175,182] value="radio" value[176,181]
    prelude[3]: Colon[184,185] value=":"
    prelude[4]: Function[185,207] name="not" name[185,188]
      value: SimpleBlock[189,206] value="["
        value[0]: Ident[190,194] value="type"
        value[1]: Delim[194,195] value="="
        value[2]: String[195,205] value="checkbox" value[196,204]
    prelude[5]: Whitespace[207,208] value=" "
  rules[9]: QualifiedRule[211,258] block[256,258]
    prelude[0]: Ident[211,216] value="input"
    prelude[1]: Colon[216,217] value=":"
    prelude[2]: Function[217,255] name="not" name[217,220]
      value[0]: SimpleBlock[221,235] value="["
        value[0]: Ident[222,226] value="type"
        value[1]: Delim[226,227] value="="
        value[2]: String[227,234] value="radio" value[228,233]
      value[1]: Comma[235,236] value=","
      value[2]: Whitespace[236,237] value=" "
      value[3]: SimpleBlock[237,254] value="["
        value[0]: Ident[238,242] value="type"
        value[1]: Delim[242,243] value="="
        value[2]: String[243,253] value="checkbox" value[244,252]
    prelude[3]: Whitespace[255,256] value=" "
  rules[10]: QualifiedRule[259,314] block[312,314]
    prelude[0]: Ident[259,266] value="section"
    prelude[1]: Colon[266,267] value=":"
    prelude[2]: Function[267,311] name="has" name[267,270]
      value[0]: Colon[271,272] value=":"
      value[1]: Function[272,310] name="not" name[272,275]
        value[0]: SimpleBlock[276,290] value="["
          value[0]: Ident[277,281] value="type"
          value[1]: Delim[281,282] value="="
          value[2]: String[282,289] value="radio" value[283,288]
        value[1]: Comma[290,291] value=","
        value[2]: Whitespace[291,292] value=" "
        value[3]: SimpleBlock[292,309] value="["
          value[0]: Ident[293,297] value="type"
          value[1]: Delim[297,298] value="="
          value[2]: String[298,308] value="checkbox" value[299,307]
    prelude[3]: Whitespace[311,312] value=" "
```

## prints {"mode":"beautify"}: code

```
a[id="test"] {
}
a[id="test"] {
}
a[id="test"] {
}
a[id=func("foo")] {
}
a[class="(╯°□°）╯︵ ┻━┻"] {
}
a[href^="//"] {
}
a[href$="/*"] {
}
a[href="http://example.com"] {
}
input:not([type="radio"]):not([type="checkbox"]) {
}
input:not([type="radio"], [type="checkbox"]) {
}
section:has(:not([type="radio"], [type="checkbox"])) {
}

```

## prints {"mode":"copy"}: code

```
a[id=test] {}
a[id="test"] {}
a[id='test'] {}
a[id=func("foo")] {}
a[class="(╯°□°）╯︵ ┻━┻"]{}
a[href^="//"] {}
a[href$="/*"] {}
a[href="http://example.com"] {}
input:not([type="radio"]):not([type="checkbox"]) {}
input:not([type="radio"], [type="checkbox"]) {}
section:has(:not([type="radio"], [type="checkbox"])) {}

```
