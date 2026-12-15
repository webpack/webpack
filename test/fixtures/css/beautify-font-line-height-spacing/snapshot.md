## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] dimension[9,13|9,10|10,13]integer delim[13,14] whitespace[14,17] number[17,18]integer whitespace[18,19] ident[19,29] semicolon[29,30] whitespace[30,31] ident[31,35] colon[35,36] function[36,41|36,40] dimension[41,45|41,43|43,45]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] delim[52,53] whitespace[53,56] number[56,57]integer whitespace[57,58] ident[58,68] semicolon[68,69] whitespace[69,70] ident[70,74] colon[74,75] ident[75,81] whitespace[81,82] number[82,85]integer whitespace[85,86] dimension[86,90|86,87|87,90]integer whitespace[90,91] delim[91,92] whitespace[92,93] number[93,96]number whitespace[96,97] string[97,102|98,101] comma[102,103] ident[103,108] semicolon[108,109] whitespace[109,110] ident[110,114] colon[114,115] dimension[115,119|115,116|116,119]integer whitespace[119,120] delim[120,121] whitespace[121,122] comment[122,139|124,137|122,124]/* whitespace[139,140] number[140,143]number whitespace[143,144] ident[144,154] semicolon[154,155] whitespace[155,156] ident[156,166] colon[166,167] ident[167,170] whitespace[170,171] ident[171,175] whitespace[175,176] delim[176,177] whitespace[177,180] ident[180,185] semicolon[185,186] whitespace[186,187] ident[187,200] colon[200,201] dimension[201,204|201,202|202,204]integer whitespace[204,205] delim[205,206] whitespace[206,209] dimension[209,212|209,210|210,212]integer semicolon[212,213] whitespace[213,214] ident[214,226] colon[226,227] number[227,229]integer whitespace[229,230] delim[230,231] whitespace[231,234] number[234,235]integer semicolon[235,236] whitespace[236,237] ident[237,242] colon[242,243] function[243,248|243,247] percentage[248,252|248,251]integer delim[252,253] number[253,254]integer right-parenthesis[254,255] semicolon[255,256] whitespace[256,257] ident[257,263] colon[263,264] dimension[264,268|264,265|265,268]integer delim[268,269] whitespace[269,272] number[272,273]integer whitespace[273,274] ident[274,284] semicolon[284,285] whitespace[285,286] right-curly-bracket[286,287] whitespace[287,288] at-keyword[288,297|289,297] whitespace[297,298] left-parenthesis[298,299] ident[299,303] colon[303,304] dimension[304,308|304,305|305,308]integer delim[308,309] whitespace[309,312] number[312,313]integer whitespace[313,314] ident[314,324] right-parenthesis[324,325] whitespace[325,326] left-curly-bracket[326,327] right-curly-bracket[327,328] whitespace[328,329] ident[329,330] whitespace[330,331] left-curly-bracket[331,332] whitespace[332,333] ident[333,337] colon[337,338] function[338,347|338,346] dimension[347,350|347,348|348,350]integer right-parenthesis[350,351] whitespace[351,352] delim[352,353] whitespace[353,356] number[356,357]integer whitespace[357,358] ident[358,368] semicolon[368,369] whitespace[369,370] ident[370,374] colon[374,375] function[375,379|375,378] ident[379,385] right-parenthesis[385,386] whitespace[386,387] delim[387,388] whitespace[388,391] number[391,392]integer whitespace[392,393] ident[393,403] semicolon[403,404] whitespace[404,405] ident[405,409] colon[409,410] function[410,418|410,417] dimension[418,421|418,419|419,421]integer right-parenthesis[421,422] whitespace[422,423] delim[423,424] whitespace[424,427] number[427,428]integer whitespace[428,429] ident[429,439] semicolon[439,440] whitespace[440,441] right-curly-bracket[441,442] whitespace[442,443] at-keyword[443,452|444,452] whitespace[452,453] left-parenthesis[453,454] ident[454,458] colon[458,459] function[459,468|459,467] dimension[468,471|468,469|469,471]integer right-parenthesis[471,472] whitespace[472,473] delim[473,474] whitespace[474,477] number[477,478]integer whitespace[478,479] ident[479,489] right-parenthesis[489,490] whitespace[490,491] left-curly-bracket[491,492] right-curly-bracket[492,493] whitespace[493,494] end=494
```

## parses: tree

```
Stylesheet[0,494]
  rules[0]: QualifiedRule[0,287] block[2,287]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="font" name[4,8] value[9,29]
      value[0]: Dimension[9,13] name="rem" value=1 integer name[10,13] value[9,10]
      value[1]: Delim[13,14] value="/"
      value[2]: Whitespace[14,17] value="   "
      value[3]: Number[17,18] value=1 integer value[17,18]
      value[4]: Whitespace[18,19] value=" "
      value[5]: Ident[19,29] value="sans-serif"
    declarations[1]: Declaration[31,68] name="font" name[31,35] value[36,68]
      value[0]: Function[36,52] name="calc" name[36,40]
        value[0]: Dimension[41,45] name="px" value=10 integer name[43,45] value[41,43]
        value[1]: Whitespace[45,46] value=" "
        value[2]: Delim[46,47] value="+"
        value[3]: Whitespace[47,48] value=" "
        value[4]: Dimension[48,51] name="vw" value=1 integer name[49,51] value[48,49]
      value[1]: Delim[52,53] value="/"
      value[2]: Whitespace[53,56] value="   "
      value[3]: Number[56,57] value=2 integer value[56,57]
      value[4]: Whitespace[57,58] value=" "
      value[5]: Ident[58,68] value="sans-serif"
    declarations[2]: Declaration[70,108] name="font" name[70,74] value[75,108]
      value[0]: Ident[75,81] value="italic"
      value[1]: Whitespace[81,82] value=" "
      value[2]: Number[82,85] value=600 integer value[82,85]
      value[3]: Whitespace[85,86] value=" "
      value[4]: Dimension[86,90] name="rem" value=1 integer name[87,90] value[86,87]
      value[5]: Whitespace[90,91] value=" "
      value[6]: Delim[91,92] value="/"
      value[7]: Whitespace[92,93] value=" "
      value[8]: Number[93,96] value=1.5 value[93,96]
      value[9]: Whitespace[96,97] value=" "
      value[10]: String[97,102] value="A B" value[98,101]
      value[11]: Comma[102,103] value=","
      value[12]: Ident[103,108] value="serif"
    declarations[3]: Declaration[110,154] name="font" name[110,114] value[115,154]
      value[0]: Dimension[115,119] name="rem" value=1 integer name[116,119] value[115,116]
      value[1]: Whitespace[119,120] value=" "
      value[2]: Delim[120,121] value="/"
      value[3]: Whitespace[121,122] value=" "
      value[4]: Whitespace[139,140] value=" "
      value[5]: Number[140,143] value=1.5 value[140,143]
      value[6]: Whitespace[143,144] value=" "
      value[7]: Ident[144,154] value="sans-serif"
    declarations[4]: Declaration[156,185] name="background" name[156,166] value[167,185]
      value[0]: Ident[167,170] value="top"
      value[1]: Whitespace[170,171] value=" "
      value[2]: Ident[171,175] value="left"
      value[3]: Whitespace[175,176] value=" "
      value[4]: Delim[176,177] value="/"
      value[5]: Whitespace[177,180] value="   "
      value[6]: Ident[180,185] value="cover"
    declarations[5]: Declaration[187,212] name="border-radius" name[187,200] value[201,212]
      value[0]: Dimension[201,204] name="px" value=1 integer name[202,204] value[201,202]
      value[1]: Whitespace[204,205] value=" "
      value[2]: Delim[205,206] value="/"
      value[3]: Whitespace[206,209] value="   "
      value[4]: Dimension[209,212] name="px" value=2 integer name[210,212] value[209,210]
    declarations[6]: Declaration[214,235] name="aspect-ratio" name[214,226] value[227,235]
      value[0]: Number[227,229] value=16 integer value[227,229]
      value[1]: Whitespace[229,230] value=" "
      value[2]: Delim[230,231] value="/"
      value[3]: Whitespace[231,234] value="   "
      value[4]: Number[234,235] value=9 integer value[234,235]
    declarations[7]: Declaration[237,255] name="width" name[237,242] value[243,255]
      value: Function[243,255] name="calc" name[243,247]
        value[0]: Percentage[248,252] value=100 integer value[248,251]
        value[1]: Delim[252,253] value="/"
        value[2]: Number[253,254] value=2 integer value[253,254]
    declarations[8]: Declaration[257,284] name="--font" name[257,263] value[264,284]
      value[0]: Dimension[264,268] name="rem" value=1 integer name[265,268] value[264,265]
      value[1]: Delim[268,269] value="/"
      value[2]: Whitespace[269,272] value="   "
      value[3]: Number[272,273] value=1 integer value[272,273]
      value[4]: Whitespace[273,274] value=" "
      value[5]: Ident[274,284] value="sans-serif"
  rules[1]: AtRule[288,328] name="supports" name[289,297] block[326,328]
    prelude[0]: Whitespace[297,298] value=" "
    prelude[1]: SimpleBlock[298,325] value="("
      value[0]: Ident[299,303] value="font"
      value[1]: Colon[303,304] value=":"
      value[2]: Dimension[304,308] name="rem" value=1 integer name[305,308] value[304,305]
      value[3]: Delim[308,309] value="/"
      value[4]: Whitespace[309,312] value="   "
      value[5]: Number[312,313] value=1 integer value[312,313]
      value[6]: Whitespace[313,314] value=" "
      value[7]: Ident[314,324] value="sans-serif"
    prelude[2]: Whitespace[325,326] value=" "
  rules[2]: QualifiedRule[329,442] block[331,442]
    prelude[0]: Ident[329,330] value="a"
    prelude[1]: Whitespace[330,331] value=" "
    declarations[0]: Declaration[333,368] name="font" name[333,337] value[338,368]
      value[0]: Function[338,351] name="--custom" name[338,346]
        value: Dimension[347,350] name="px" value=1 integer name[348,350] value[347,348]
      value[1]: Whitespace[351,352] value=" "
      value[2]: Delim[352,353] value="/"
      value[3]: Whitespace[353,356] value="   "
      value[4]: Number[356,357] value=2 integer value[356,357]
      value[5]: Whitespace[357,358] value=" "
      value[6]: Ident[358,368] value="sans-serif"
    declarations[1]: Declaration[370,403] name="font" name[370,374] value[375,403]
      value[0]: Function[375,386] name="var" name[375,378]
        value: Ident[379,385] value="--size"
      value[1]: Whitespace[386,387] value=" "
      value[2]: Delim[387,388] value="/"
      value[3]: Whitespace[388,391] value="   "
      value[4]: Number[391,392] value=2 integer value[391,392]
      value[5]: Whitespace[392,393] value=" "
      value[6]: Ident[393,403] value="sans-serif"
    declarations[2]: Declaration[405,439] name="font" name[405,409] value[410,439]
      value[0]: Function[410,422] name="unknown" name[410,417]
        value: Dimension[418,421] name="px" value=1 integer name[419,421] value[418,419]
      value[1]: Whitespace[422,423] value=" "
      value[2]: Delim[423,424] value="/"
      value[3]: Whitespace[424,427] value="   "
      value[4]: Number[427,428] value=2 integer value[427,428]
      value[5]: Whitespace[428,429] value=" "
      value[6]: Ident[429,439] value="sans-serif"
  rules[3]: AtRule[443,493] name="supports" name[444,452] block[491,493]
    prelude[0]: Whitespace[452,453] value=" "
    prelude[1]: SimpleBlock[453,490] value="("
      value[0]: Ident[454,458] value="font"
      value[1]: Colon[458,459] value=":"
      value[2]: Function[459,472] name="--custom" name[459,467]
        value: Dimension[468,471] name="px" value=1 integer name[469,471] value[468,469]
      value[3]: Whitespace[472,473] value=" "
      value[4]: Delim[473,474] value="/"
      value[5]: Whitespace[474,477] value="   "
      value[6]: Number[477,478] value=2 integer value[477,478]
      value[7]: Whitespace[478,479] value=" "
      value[8]: Ident[479,489] value="sans-serif"
    prelude[2]: Whitespace[490,491] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  font: 1rem/1 sans-serif;
  font: calc(10px + 1vw)/2 sans-serif;
  font:
    italic 600 1rem / 1.5 "A B",
    serif;
  font: 1rem / /* line height */ 1.5 sans-serif;
  background: top left / cover;
  border-radius: 1px / 2px;
  aspect-ratio: 16 / 9;
  width: calc(100% / 2);
  --font: 1rem/1 sans-serif;
}
@supports (font: 1rem/1 sans-serif) {
}
a {
  font: --custom(1px) / 2 sans-serif;
  font: var(--size) / 2 sans-serif;
  font: unknown(1px) / 2 sans-serif;
}
@supports (font: --custom(1px) / 2 sans-serif) {
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:16/9;--font:1rem/ 1 sans-serif;background:top left/cover;border-radius:1px/2px;width:50%;font:1rem/1 sans-serif;font:calc(10px + 1vw)/2 sans-serif;font:italic 600 1rem/1.5 A B,serif;font:1rem/1.5 sans-serif}a{font:--custom(1px)/2 sans-serif;font:var(--size)/2 sans-serif;font:unknown(1px)/2 sans-serif}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  font: 1rem/1 sans-serif;
  font: calc(10px + 1vw)/2 sans-serif;
  font:
    italic 600 1rem / 1.5 "A B",
    serif;
  font: 1rem / /* line height */ 1.5
    sans-serif;
  background: top left / cover;
  border-radius: 1px / 2px;
  aspect-ratio: 16 / 9;
  width: calc(100% / 2);
  --font: 1rem/1 sans-serif;
}
@supports (font: 1rem/1 sans-serif) {
}
a {
  font: --custom(1px) / 2 sans-serif;
  font: var(--size) / 2 sans-serif;
  font: unknown(1px) / 2 sans-serif;
}
@supports (
  font: --custom(1px) / 2 sans-serif
) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    font: 1rem/1 sans-serif;
    font: calc(10px + 1vw)/2 sans-serif;
    font:
        italic 600 1rem / 1.5 "A B",
        serif;
    font: 1rem / /* line height */ 1.5
        sans-serif;
    background: top left / cover;
    border-radius: 1px / 2px;
    aspect-ratio: 16 / 9;
    width: calc(100% / 2);
    --font: 1rem/1 sans-serif;
}
@supports (font: 1rem/1 sans-serif) {
}
a {
    font: --custom(1px) / 2 sans-serif;
    font: var(--size) / 2 sans-serif;
    font: unknown(1px) / 2 sans-serif;
}
@supports (
    font: --custom(1px) / 2 sans-serif
) {
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  font: 1rem/1 sans-serif;
  font: calc(10px + 1vw)/2 sans-serif;
  font:
    italic 600 1rem / 1.5 "A B",
    serif;
  font: 1rem / 1.5 sans-serif;
  background: top left / cover;
  border-radius: 1px / 2px;
  aspect-ratio: 16 / 9;
  width: calc(100% / 2);
  --font: 1rem/1 sans-serif;
}
@supports (font: 1rem/1 sans-serif) {
}
a {
  font: --custom(1px) / 2 sans-serif;
  font: var(--size) / 2 sans-serif;
  font: unknown(1px) / 2 sans-serif;
}
@supports (font: --custom(1px) / 2 sans-serif) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{aspect-ratio:16/9;--font:1rem/ 1 sans-serif;background:top left/cover;border-radius:1px/2px;width:50%;font:1rem/1 sans-serif;font:calc(10px + 1vw)/2 sans-serif;font:italic 600 1rem/1.5 A B,serif;font:1rem/1.5 sans-serif}a{font:--custom(1px)/2 sans-serif;font:var(--size)/2 sans-serif;font:unknown(1px)/2 sans-serif}
```

## prints {"mode":"copy"}: code

```
a {
font:1rem/   1 sans-serif;
font:calc(10px + 1vw)/   2 sans-serif;
font:italic 600 1rem / 1.5 "A B",serif;
font:1rem / /* line height */ 1.5 sans-serif;
background:top left /   cover;
border-radius:1px /   2px;
aspect-ratio:16 /   9;
width:calc(100%/2);
--font:1rem/   1 sans-serif;
}
@supports (font:1rem/   1 sans-serif) {}
a { font:--custom(1px) /   2 sans-serif; font:var(--size) /   2 sans-serif; font:unknown(1px) /   2 sans-serif; }
@supports (font:--custom(1px) /   2 sans-serif) {}

```
