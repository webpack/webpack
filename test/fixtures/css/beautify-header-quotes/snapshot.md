## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,24] whitespace[24,25] ident[25,26] left-square-bracket[26,27] ident[27,32] delim[32,33] delim[33,34] string[34,41|35,40] right-square-bracket[41,42] comma[42,43] ident[43,44] left-square-bracket[44,45] ident[45,50] delim[50,51] delim[51,52] string[52,60|53,59] right-square-bracket[60,61] semicolon[61,62] whitespace[62,63] at-keyword[63,70|64,70] whitespace[70,71] function[71,75|71,74] string[75,84|76,83] right-parenthesis[84,85] semicolon[85,86] whitespace[86,87] at-keyword[87,94|88,94] whitespace[94,95] string[95,104|96,103] whitespace[104,105] ident[105,111] semicolon[111,112] whitespace[112,113] at-keyword[113,122|114,122] whitespace[122,123] left-parenthesis[123,124] ident[124,131] colon[131,132] ident[132,135] whitespace[135,136] string[136,141|137,140] whitespace[141,142] ident[142,147] whitespace[147,148] string[148,154|149,153] right-parenthesis[154,155] whitespace[155,156] left-curly-bracket[156,157] right-curly-bracket[157,158] whitespace[158,159] at-keyword[159,168|160,168] whitespace[168,169] left-parenthesis[169,170] ident[170,177] colon[177,178] function[178,182|178,181] ident[182,188] comma[188,189] string[189,195|190,194] right-parenthesis[195,196] right-parenthesis[196,197] whitespace[197,198] left-curly-bracket[198,199] right-curly-bracket[199,200] whitespace[200,201] at-keyword[201,211|202,211] whitespace[211,212] function[212,218|212,217] ident[218,224] colon[224,225] string[225,231|226,230] right-parenthesis[231,232] whitespace[232,233] left-curly-bracket[233,234] right-curly-bracket[234,235] whitespace[235,236] at-keyword[236,244|237,244] whitespace[244,245] left-parenthesis[245,246] string[246,252|247,251] right-parenthesis[252,253] whitespace[253,254] left-curly-bracket[254,255] right-curly-bracket[255,256] whitespace[256,258] at-keyword[258,265|259,265] whitespace[265,266] function[266,270|266,269] string[270,279|271,278] comma[279,280] string[280,289|281,288] right-parenthesis[289,290] semicolon[290,291] whitespace[291,292] at-keyword[292,299|293,299] whitespace[299,300] warning[307,308]:unexpected-character-in-url bad-url[300,314] right-parenthesis[314,315] semicolon[315,316] whitespace[316,317] at-keyword[317,324|318,324] whitespace[324,325] function[325,331|325,330] string[331,339|332,338] right-parenthesis[339,340] semicolon[340,341] whitespace[341,342] at-keyword[342,351|343,351] whitespace[351,352] left-parenthesis[352,353] ident[353,361] colon[361,362] string[362,367|363,366] right-parenthesis[367,368] whitespace[368,369] left-curly-bracket[369,370] right-curly-bracket[370,371] whitespace[371,372] end=372
```

## parses: tree

```
Stylesheet[0,372]
  rules[0]: AtRule[0,61] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,24] value="--icon"
    prelude[3]: Whitespace[24,25] value=" "
    prelude[4]: Ident[25,26] value="i"
    prelude[5]: SimpleBlock[26,42] value="["
      value[0]: Ident[27,32] value="class"
      value[1]: Delim[32,33] value="^"
      value[2]: Delim[33,34] value="="
      value[3]: String[34,41] value="icon-" value[35,40]
    prelude[6]: Comma[42,43] value=","
    prelude[7]: Ident[43,44] value="i"
    prelude[8]: SimpleBlock[44,61] value="["
      value[0]: Ident[45,50] value="class"
      value[1]: Delim[50,51] value="*"
      value[2]: Delim[51,52] value="="
      value[3]: String[52,60] value=" icon-" value[53,59]
  rules[1]: AtRule[63,85] name="import" name[64,70]
    prelude[0]: Whitespace[70,71] value=" "
    prelude[1]: Function[71,85] name="url" name[71,74]
      value: String[75,84] value="foo.css" value[76,83]
  rules[2]: AtRule[87,111] name="import" name[88,94]
    prelude[0]: Whitespace[94,95] value=" "
    prelude[1]: String[95,104] value="bar.css" value[96,103]
    prelude[2]: Whitespace[104,105] value=" "
    prelude[3]: Ident[105,111] value="screen"
  rules[3]: AtRule[113,158] name="supports" name[114,122] block[156,158]
    prelude[0]: Whitespace[122,123] value=" "
    prelude[1]: SimpleBlock[123,155] value="("
      value[0]: Ident[124,131] value="content"
      value[1]: Colon[131,132] value=":"
      value[2]: Ident[132,135] value="one"
      value[3]: Whitespace[135,136] value=" "
      value[4]: String[136,141] value="two" value[137,140]
      value[5]: Whitespace[141,142] value=" "
      value[6]: Ident[142,147] value="three"
      value[7]: Whitespace[147,148] value=" "
      value[8]: String[148,154] value="four" value[149,153]
    prelude[2]: Whitespace[155,156] value=" "
  rules[4]: AtRule[159,200] name="supports" name[160,168] block[198,200]
    prelude[0]: Whitespace[168,169] value=" "
    prelude[1]: SimpleBlock[169,197] value="("
      value[0]: Ident[170,177] value="content"
      value[1]: Colon[177,178] value=":"
      value[2]: Function[178,196] name="var" name[178,181]
        value[0]: Ident[182,188] value="--text"
        value[1]: Comma[188,189] value=","
        value[2]: String[189,195] value="keep" value[190,194]
    prelude[2]: Whitespace[197,198] value=" "
  rules[5]: AtRule[201,235] name="container" name[202,211] block[233,235]
    prelude[0]: Whitespace[211,212] value=" "
    prelude[1]: Function[212,232] name="style" name[212,217]
      value[0]: Ident[218,224] value="--text"
      value[1]: Colon[224,225] value=":"
      value[2]: String[225,231] value="keep" value[226,230]
    prelude[2]: Whitespace[232,233] value=" "
  rules[6]: AtRule[236,256] name="unknown" name[237,244] block[254,256]
    prelude[0]: Whitespace[244,245] value=" "
    prelude[1]: SimpleBlock[245,253] value="("
      value: String[246,252] value="keep" value[247,251]
    prelude[2]: Whitespace[253,254] value=" "
  rules[7]: AtRule[258,290] name="import" name[259,265]
    prelude[0]: Whitespace[265,266] value=" "
    prelude[1]: Function[266,290] name="url" name[266,269]
      value[0]: String[270,279] value="one.css" value[271,278]
      value[1]: Comma[279,280] value=","
      value[2]: String[280,289] value="two.css" value[281,288]
  rules[8]: AtRule[292,315] name="import" name[293,299]
    prelude[0]: Whitespace[299,300] value=" "
    prelude[1]: BadUrl[300,314] value="url(var(--url)"
    prelude[2]: RightParenthesis[314,315] value=")"
  rules[9]: AtRule[317,340] name="import" name[318,324]
    prelude[0]: Whitespace[324,325] value=" "
    prelude[1]: Function[325,340] name="layer" name[325,330]
      value: String[331,339] value="opaque" value[332,338]
  rules[10]: AtRule[342,371] name="supports" name[343,351] block[369,371]
    prelude[0]: Whitespace[351,352] value=" "
    prelude[1]: SimpleBlock[352,368] value="("
      value[0]: Ident[353,361] value="--custom"
      value[1]: Colon[361,362] value=":"
      value[2]: String[362,367] value="raw" value[363,366]
    prelude[2]: Whitespace[368,369] value=" "
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--icon i[class^="icon-"], i[class*=" icon-"];
@import url("foo.css");
@import "bar.css" screen;
@supports (content: one "two" three "four") {
}
@supports (content: var(--text, 'keep')) {
}
@container style(--text: 'keep') {
}
@unknown ("keep") {
}

@import url('one.css','two.css');
@import url(var(--url));
@import layer('opaque');
@supports (--custom: 'raw') {
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--icon i[class^="icon-"],i[class*=" icon-"];@import url(foo.css);@import "bar.css" screen;@supports(content:one "two" three "four"){}@supports(content:var(--text,"keep")){}@container style(--text:'keep'){}@unknown ("keep"){}@import url("one.css","two.css");@import url(var(--url));@import layer("opaque");@supports(--custom:"raw"){}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@custom-selector :--icon
  i[class^="icon-"],
  i[class*=" icon-"];
@import url("foo.css");
@import "bar.css" screen;
@supports (
  content: one "two" three "four"
) {
}
@supports (content: var(--text, 'keep')) {
}
@container style(--text: 'keep') {
}
@unknown ("keep") {
}

@import url('one.css','two.css');
@import url(var(--url));
@import layer('opaque');
@supports (--custom: 'raw') {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@custom-selector :--icon
    i[class^="icon-"],
    i[class*=" icon-"];
@import url("foo.css");
@import "bar.css" screen;
@supports (
    content: one "two" three "four"
) {
}
@supports (content: var(--text, 'keep')) {
}
@container style(--text: 'keep') {
}
@unknown ("keep") {
}

@import url('one.css','two.css');
@import url(var(--url));
@import layer('opaque');
@supports (--custom: 'raw') {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@custom-selector :--icon i[class^="icon-"],i[class*=" icon-"];@import url(foo.css);@import "bar.css" screen;@supports(content:one "two" three "four"){}@supports(content:var(--text,"keep")){}@container style(--text:'keep'){}@unknown ("keep"){}@import url("one.css","two.css");@import url(var(--url));@import layer("opaque");@supports(--custom:"raw"){}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--icon i[class^='icon-'],i[class*=' icon-'];
@import url('foo.css');
@import 'bar.css' screen;
@supports (content:one "two" three 'four') {}
@supports (content:var(--text,'keep')) {}
@container style(--text:'keep') {}
@unknown ('keep') {}

@import url('one.css','two.css');
@import url(var(--url));
@import layer('opaque');
@supports (--custom:'raw') {}

```

## parses: errors

```
warning[307,308]:unexpected-character-in-url
```

## prints {"mode":"beautify","transforms":{"normalizeQuotes":false},"source":"input.css"}: code

```
@custom-selector :--icon i[class^='icon-'], i[class*=' icon-'];
@import url('foo.css');
@import "bar.css" screen;
@supports (content: one "two" three 'four') {
}
@supports (content: var(--text, 'keep')) {
}
@container style(--text: 'keep') {
}
@unknown ('keep') {
}

@import url('one.css','two.css');
@import url(var(--url));
@import layer('opaque');
@supports (--custom: 'raw') {
}

```
