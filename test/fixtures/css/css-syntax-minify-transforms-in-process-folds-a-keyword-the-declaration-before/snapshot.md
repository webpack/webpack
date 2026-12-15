## tokenizes: tokens

```
ident[0,4] colon[4,5] function[5,10|5,9] ident[10,12] right-parenthesis[12,13] comma[13,14] whitespace[14,15] delim[15,16] ident[16,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,28] ident[28,39] colon[39,40] whitespace[40,41] ident[41,54] comma[54,55] whitespace[55,56] ident[56,65] comma[65,66] whitespace[66,67] ident[67,85] comma[85,86] whitespace[86,87] string[87,97|88,96] comma[97,98] whitespace[98,99] ident[99,105] comma[105,106] whitespace[106,107] string[107,122|108,121] comma[122,123] whitespace[123,124] string[124,140|125,139] comma[140,141] whitespace[141,142] ident[142,152] semicolon[152,153] whitespace[153,154] right-curly-bracket[154,155] whitespace[155,156] delim[156,157] ident[157,160] delim[160,161] ident[161,170] whitespace[170,171] left-curly-bracket[171,172] whitespace[172,175] ident[175,185] colon[185,186] whitespace[186,187] ident[187,198] semicolon[198,199] whitespace[199,202] ident[202,208] colon[208,209] whitespace[209,210] number[210,211]integer semicolon[211,212] whitespace[212,215] ident[215,220] colon[220,221] whitespace[221,222] ident[222,234] semicolon[234,235] whitespace[235,236] right-curly-bracket[236,237] end=237
```

## parses: tree

```
Stylesheet[0,237]
  rules[0]: QualifiedRule[0,155] block[24,155]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Function[5,13] name="lang" name[5,9]
      value: Ident[10,12] value="ko"
    prelude[3]: Comma[13,14] value=","
    prelude[4]: Whitespace[14,15] value="\n"
    prelude[5]: Delim[15,16] value="."
    prelude[6]: Ident[16,23] value="lang-ko"
    prelude[7]: Whitespace[23,24] value=" "
    declarations: Declaration[28,152] name="font-family" name[28,39] value[41,152]
      value[0]: Ident[41,54] value="-apple-system"
      value[1]: Comma[54,55] value=","
      value[2]: Whitespace[55,56] value=" "
      value[3]: Ident[56,65] value="system-ui"
      value[4]: Comma[65,66] value=","
      value[5]: Whitespace[66,67] value=" "
      value[6]: Ident[67,85] value="BlinkMacSystemFont"
      value[7]: Comma[85,86] value=","
      value[8]: Whitespace[86,87] value=" "
      value[9]: String[87,97] value="Segoe UI" value[88,96]
      value[10]: Comma[97,98] value=","
      value[11]: Whitespace[98,99] value=" "
      value[12]: Ident[99,105] value="Roboto"
      value[13]: Comma[105,106] value=","
      value[14]: Whitespace[106,107] value=" "
      value[15]: String[107,122] value="Sample Gothic" value[108,121]
      value[16]: Comma[122,123] value=","
      value[17]: Whitespace[123,124] value=" "
      value[18]: String[124,140] value="Helvetica Neue" value[125,139]
      value[19]: Comma[140,141] value=","
      value[20]: Whitespace[141,142] value=" "
      value[21]: Ident[142,152] value="sans-serif"
  rules[1]: QualifiedRule[156,237] block[171,237]
    prelude[0]: Delim[156,157] value="."
    prelude[1]: Ident[157,160] value="btn"
    prelude[2]: Delim[160,161] value="."
    prelude[3]: Ident[161,170] value="btn-clear"
    prelude[4]: Whitespace[170,171] value=" "
    declarations[0]: Declaration[175,198] name="background" name[175,185] value[187,198]
      value: Ident[187,198] value="transparent"
    declarations[1]: Declaration[202,211] name="border" name[202,208] value[210,211]
      value: Number[210,211] value=0 integer value[210,211]
    declarations[2]: Declaration[215,234] name="color" name[215,220] value[222,234]
      value: Ident[222,234] value="currentColor"
```

## prints {"mode":"beautify"}: code

```
html:lang(ko),
.lang-ko {
  font-family:
    -apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Sample Gothic", "Helvetica Neue", sans-serif;
}
.btn.btn-clear {
  background: transparent;
  border: 0;
  color: currentColor;
}

```

## prints {"mode":"minify"}: code

```
.lang-ko,html:lang(ko){font-family:-apple-system,system-ui,BlinkMacSystemFont,Segoe UI,Roboto,Sample Gothic,Helvetica Neue,sans-serif}.btn.btn-clear{color:currentcolor;background:none;border:0}
```

## prints {"mode":"copy"}: code

```
html:lang(ko),
.lang-ko {
  font-family: -apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Sample Gothic", "Helvetica Neue", sans-serif;
}
.btn.btn-clear {
  background: transparent;
  border: 0;
  color: currentColor;
}
```
