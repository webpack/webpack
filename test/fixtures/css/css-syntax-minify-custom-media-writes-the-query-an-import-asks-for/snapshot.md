## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] left-parenthesis[16,17] ident[17,20] right-parenthesis[20,21] semicolon[21,22] at-keyword[22,29|23,29] whitespace[29,30] url[30,40|34,39] whitespace[40,41] ident[41,46] whitespace[46,47] left-parenthesis[47,48] ident[48,51] right-parenthesis[51,52] semicolon[52,53] at-keyword[53,60|54,60] whitespace[60,61] function[61,65|61,64] string[65,72|66,71] right-parenthesis[72,73] whitespace[73,74] function[74,80|74,79] ident[80,81] right-parenthesis[81,82] whitespace[82,83] function[83,92|83,91] ident[92,95] colon[95,96] number[96,97]integer right-parenthesis[97,98] whitespace[98,99] left-parenthesis[99,100] ident[100,103] right-parenthesis[103,104] semicolon[104,105] at-keyword[105,112|106,112] whitespace[112,113] url[113,123|117,122] whitespace[123,124] function[124,133|124,132] ident[133,136] colon[136,137] number[137,138]integer right-parenthesis[138,139] whitespace[139,140] left-parenthesis[140,141] ident[141,144] right-parenthesis[144,145] semicolon[145,146] at-keyword[146,153|147,153] whitespace[153,154] function[154,158|154,157] string[158,165|159,164] right-parenthesis[165,166] whitespace[166,167] left-parenthesis[167,168] ident[168,171] right-parenthesis[171,172] semicolon[172,173] at-keyword[173,180|174,180] whitespace[180,181] left-parenthesis[181,182] ident[182,185] right-parenthesis[185,186] semicolon[186,187] at-keyword[187,194|188,194] whitespace[194,195] string[195,202|196,201] semicolon[202,203] at-keyword[203,210|204,210] whitespace[210,211] string[211,218|212,217] whitespace[218,219] ident[219,224] semicolon[224,225] at-keyword[225,238|226,238] whitespace[238,239] ident[239,242] whitespace[242,243] left-parenthesis[243,244] ident[244,249] delim[249,250] delim[250,251] dimension[251,256|251,254|254,256]integer right-parenthesis[256,257] semicolon[257,258] end=258
```

## parses: tree

```
Stylesheet[0,258]
  rules[0]: AtRule[0,21] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,21] value="("
      value: Ident[17,20] value="--n"
  rules[1]: AtRule[22,52] name="import" name[23,29]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Url[30,40] value="b.css" value[34,39]
    prelude[2]: Whitespace[40,41] value=" "
    prelude[3]: Ident[41,46] value="layer"
    prelude[4]: Whitespace[46,47] value=" "
    prelude[5]: SimpleBlock[47,52] value="("
      value: Ident[48,51] value="--n"
  rules[2]: AtRule[53,104] name="import" name[54,60]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Function[61,73] name="url" name[61,64]
      value: String[65,72] value="c.css" value[66,71]
    prelude[2]: Whitespace[73,74] value=" "
    prelude[3]: Function[74,82] name="layer" name[74,79]
      value: Ident[80,81] value="x"
    prelude[4]: Whitespace[82,83] value=" "
    prelude[5]: Function[83,98] name="supports" name[83,91]
      value[0]: Ident[92,95] value="top"
      value[1]: Colon[95,96] value=":"
      value[2]: Number[96,97] value=0 integer value[96,97]
    prelude[6]: Whitespace[98,99] value=" "
    prelude[7]: SimpleBlock[99,104] value="("
      value: Ident[100,103] value="--n"
  rules[3]: AtRule[105,145] name="import" name[106,112]
    prelude[0]: Whitespace[112,113] value=" "
    prelude[1]: Url[113,123] value="d.css" value[117,122]
    prelude[2]: Whitespace[123,124] value=" "
    prelude[3]: Function[124,139] name="supports" name[124,132]
      value[0]: Ident[133,136] value="top"
      value[1]: Colon[136,137] value=":"
      value[2]: Number[137,138] value=0 integer value[137,138]
    prelude[4]: Whitespace[139,140] value=" "
    prelude[5]: SimpleBlock[140,145] value="("
      value: Ident[141,144] value="--n"
  rules[4]: AtRule[146,172] name="import" name[147,153]
    prelude[0]: Whitespace[153,154] value=" "
    prelude[1]: Function[154,166] name="src" name[154,157]
      value: String[158,165] value="e.css" value[159,164]
    prelude[2]: Whitespace[166,167] value=" "
    prelude[3]: SimpleBlock[167,172] value="("
      value: Ident[168,171] value="--n"
  rules[5]: AtRule[173,186] name="import" name[174,180]
    prelude[0]: Whitespace[180,181] value=" "
    prelude[1]: SimpleBlock[181,186] value="("
      value: Ident[182,185] value="--n"
  rules[6]: AtRule[187,202] name="import" name[188,194]
    prelude[0]: Whitespace[194,195] value=" "
    prelude[1]: String[195,202] value="f.css" value[196,201]
  rules[7]: AtRule[203,224] name="import" name[204,210]
    prelude[0]: Whitespace[210,211] value=" "
    prelude[1]: String[211,218] value="g.css" value[212,217]
    prelude[2]: Whitespace[218,219] value=" "
    prelude[3]: Ident[219,224] value="layer"
  rules[8]: AtRule[225,257] name="custom-media" name[226,238]
    prelude[0]: Whitespace[238,239] value=" "
    prelude[1]: Ident[239,242] value="--n"
    prelude[2]: Whitespace[242,243] value=" "
    prelude[3]: SimpleBlock[243,257] value="("
      value[0]: Ident[244,249] value="width"
      value[1]: Delim[249,250] value=">"
      value[2]: Delim[250,251] value="="
      value[3]: Dimension[251,256] name="px" value=100 integer name[254,256] value[251,254]
```

## prints {"mode":"beautify"}: code

```
@import "a.css" (--n);
@import url(b.css) layer (--n);
@import url("c.css") layer(x) supports(top: 0) (--n);
@import url(d.css) supports(top: 0) (--n);
@import src("e.css") (--n);
@import (--n);
@import "f.css";
@import "g.css" layer;
@custom-media --n (width>=100px);

```

## prints {"mode":"minify"}: code

```
@import "a.css" (--n);@import url(b.css) layer (--n);@import url(c.css) layer(x) supports(top:0) (--n);@import url(d.css) supports(top:0) (--n);@import src("e.css") (--n);@import (--n);@import "f.css";@import "g.css" layer;@custom-media --n (width>=100px);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@import "a.css" (width>=100px);@import url(b.css) layer (width>=100px);@import url(c.css) layer(x) supports(top:0) (width>=100px);@import url(d.css) supports(top:0) (width>=100px);@import src("e.css") (width>=100px);@import (--n);@import "f.css";@import "g.css" layer;
```

## prints {"mode":"minify","transforms":{"customMedia":true,"customSelectors":true}}: code

```
@import "a.css" (width>=100px);@import url(b.css) layer (width>=100px);@import url(c.css) layer(x) supports(top:0) (width>=100px);@import url(d.css) supports(top:0) (width>=100px);@import src("e.css") (width>=100px);@import (--n);@import "f.css";@import "g.css" layer;@custom-media --n (width>=100px);
```

## prints {"mode":"copy"}: code

```
@import "a.css" (--n);@import url(b.css) layer (--n);@import url("c.css") layer(x) supports(top:0) (--n);@import url(d.css) supports(top:0) (--n);@import src("e.css") (--n);@import (--n);@import "f.css";@import "g.css" layer;@custom-media --n (width>=100px);
```
