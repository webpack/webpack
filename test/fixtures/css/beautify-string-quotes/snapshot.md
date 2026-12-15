## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,13] colon[13,14] whitespace[14,15] string[15,22|16,21] semicolon[22,23] whitespace[23,26] ident[26,37] colon[37,38] whitespace[38,39] string[39,50|40,49] semicolon[50,51] whitespace[51,54] ident[54,61] colon[61,62] whitespace[62,63] string[63,65|64,64] semicolon[65,66] whitespace[66,69] ident[69,76] colon[76,77] whitespace[77,78] string[78,82|79,81] semicolon[82,83] whitespace[83,86] ident[86,93] colon[93,94] whitespace[94,95] string[95,99|96,98] semicolon[99,100] whitespace[100,103] ident[103,110] colon[110,111] whitespace[111,112] string[112,119|113,118] semicolon[119,120] whitespace[120,123] ident[123,130] colon[130,131] whitespace[131,132] string[132,140|133,139] semicolon[140,141] whitespace[141,144] ident[144,151] colon[151,152] whitespace[152,153] string[153,157|154,156] semicolon[157,158] whitespace[158,161] ident[161,168] colon[168,169] whitespace[169,170] string[170,184|171,183] semicolon[184,185] whitespace[185,188] ident[188,195] colon[195,196] whitespace[196,197] string[197,206|198,205] semicolon[206,207] whitespace[207,210] ident[210,213] colon[213,214] whitespace[214,215] function[215,219|215,218] string[219,230|220,229] right-parenthesis[230,231] whitespace[231,232] function[232,239|232,238] string[239,245|240,244] right-parenthesis[245,246] semicolon[246,247] whitespace[247,248] right-curly-bracket[248,249] whitespace[249,250] end=250
```

## parses: tree

```
Stylesheet[0,250]
  rules: QualifiedRule[0,249] block[2,249]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,22] name="content" name[6,13] value[15,22]
      value: String[15,22] value="hello" value[16,21]
    declarations[1]: Declaration[26,50] name="font-family" name[26,37] value[39,50]
      value: String[39,50] value="Open Sans" value[40,49]
    declarations[2]: Declaration[54,65] name="content" name[54,61] value[63,65]
      value: String[63,65] value[64,64]
    declarations[3]: Declaration[69,82] name="content" name[69,76] value[78,82]
      value: String[78,82] value="\n" value[79,81]
    declarations[4]: Declaration[86,99] name="content" name[86,93] value[95,99]
      value: String[95,99] value="🐶" value[96,98]
    declarations[5]: Declaration[103,119] name="content" name[103,110] value[112,119]
      value: String[112,119] value="\"'\"" value[113,118]
    declarations[6]: Declaration[123,140] name="content" name[123,130] value[132,140]
      value: String[132,140] value="\"\"''" value[133,139]
    declarations[7]: Declaration[144,157] name="content" name[144,151] value[153,157]
      value: String[153,157] value="\\" value[154,156]
    declarations[8]: Declaration[161,184] name="content" name[161,168] value[170,184]
      value: String[170,184] value="ꯄfoo n" value[171,183]
    declarations[9]: Declaration[188,206] name="content" name[188,195] value[197,206]
      value: String[197,206] value="\\\"'\\" value[198,205]
    declarations[10]: Declaration[210,246] name="src" name[210,213] value[215,246]
      value[0]: Function[215,231] name="url" name[215,218]
        value: String[219,230] value="font.woff" value[220,229]
      value[1]: Whitespace[231,232] value=" "
      value[2]: Function[232,246] name="format" name[232,238]
        value: String[239,245] value="woff" value[240,244]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "hello";
  font-family: "Open Sans";
  content: "";
  content: "\A";
  content: "🐶";
  content: '"\'"';
  content: "\"\"''";
  content: "\\";
  content: "\Abc4 foo \n";
  content: "\\\"'\\";
  src: url("font.woff") format("woff");
}

```

## prints {"mode":"minify"}: code

```
a{content:"hello";font-family:Open Sans;content:"";content:"\A";content:"🐶";content:"\"'\"";content:'""\'\'';content:"\\";content:"\Abc4 foo \n";content:"\\\"'\\";src:url(font.woff)format("woff")}
```

## prints {"mode":"minify","source":"input.css"}: code

```
a{content:"hello";font-family:Open Sans;content:"";content:"\A";content:"🐶";content:"\"'\"";content:'""\'\'';content:"\\";content:"\Abc4 foo \n";content:"\\\"'\\";src:url(font.woff)format("woff")}
```

## prints {"mode":"copy"}: code

```
a {
  content: 'hello';
  font-family: 'Open Sans';
  content: '';
  content: '\A';
  content: '🐶';
  content: "\"'\"";
  content: '""\'\'';
  content: '\\';
  content: '\Abc4 foo \n';
  content: "\\\"'\\";
  src: url('font.woff') format('woff');
}

```
