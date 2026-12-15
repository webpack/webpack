## tokenizes: tokens

```
comment[0,39|2,37|0,2]/* whitespace[39,40] ident[40,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,48] ident[48,53] colon[53,54] whitespace[54,55] function[55,59|55,58] number[59,60]integer comma[60,61] whitespace[61,62] number[62,65]integer comma[65,66] whitespace[66,67] number[67,70]integer right-parenthesis[70,71] semicolon[71,72] whitespace[72,75] ident[75,80] colon[80,81] whitespace[81,82] function[82,87|82,86] number[87,88]integer comma[88,89] whitespace[89,90] number[90,93]integer comma[93,94] whitespace[94,95] number[95,98]integer comma[98,99] whitespace[99,100] number[100,103]number right-parenthesis[103,104] semicolon[104,105] whitespace[105,108] ident[108,113] colon[113,114] whitespace[114,115] function[115,119|115,118] number[119,122]integer comma[122,123] whitespace[123,124] percentage[124,127|124,126]integer comma[127,128] whitespace[128,129] percentage[129,132|129,131]integer right-parenthesis[132,133] semicolon[133,134] whitespace[134,137] ident[137,142] colon[142,143] whitespace[143,144] function[144,149|144,148] number[149,152]integer comma[152,153] whitespace[153,154] percentage[154,157|154,156]integer comma[157,158] whitespace[158,159] percentage[159,162|159,161]integer comma[162,163] whitespace[163,164] number[164,167]number right-parenthesis[167,168] semicolon[168,169] whitespace[169,172] ident[172,177] colon[177,178] whitespace[178,179] function[179,183|179,182] percentage[183,189|183,188]number whitespace[189,190] number[190,196]number whitespace[196,197] number[197,202]number whitespace[202,203] delim[203,204] whitespace[204,205] percentage[205,208|205,207]integer right-parenthesis[208,209] semicolon[209,210] whitespace[210,213] ident[213,218] colon[218,219] whitespace[219,220] function[220,224|220,223] percentage[224,230|224,229]number whitespace[230,231] number[231,236]number whitespace[236,237] number[237,243]number whitespace[243,244] delim[244,245] whitespace[245,246] percentage[246,249|246,248]integer right-parenthesis[249,250] semicolon[250,251] whitespace[251,254] comment[254,287|256,285|254,256]/* whitespace[287,288] right-curly-bracket[288,289] whitespace[289,291] ident[291,294] whitespace[294,295] left-curly-bracket[295,296] whitespace[296,299] ident[299,304] colon[304,305] whitespace[305,306] function[306,310|306,309] number[310,311]integer whitespace[311,312] number[312,315]integer whitespace[315,316] number[316,319]integer right-parenthesis[319,320] semicolon[320,321] whitespace[321,324] ident[324,329] colon[329,330] whitespace[330,331] function[331,335|331,334] number[335,336]integer whitespace[336,337] number[337,340]integer whitespace[340,341] number[341,344]integer whitespace[344,345] delim[345,346] whitespace[346,347] percentage[347,350|347,349]integer right-parenthesis[350,351] semicolon[351,352] whitespace[352,355] ident[355,360] colon[360,361] whitespace[361,362] function[362,366|362,365] dimension[366,372|366,369|369,372]integer whitespace[372,373] percentage[373,376|373,375]integer whitespace[376,377] percentage[377,380|377,379]integer right-parenthesis[380,381] semicolon[381,382] whitespace[382,385] ident[385,390] colon[390,391] whitespace[391,392] function[392,396|392,395] dimension[396,402|396,399|399,402]integer whitespace[402,403] percentage[403,406|403,405]integer whitespace[406,407] percentage[407,410|407,409]integer whitespace[410,411] delim[411,412] whitespace[412,413] percentage[413,416|413,415]integer right-parenthesis[416,417] semicolon[417,418] whitespace[418,421] ident[421,426] colon[426,427] whitespace[427,428] function[428,432|428,431] percentage[432,438|432,437]number whitespace[438,439] number[439,445]number whitespace[445,446] number[446,451]number whitespace[451,452] delim[452,453] whitespace[453,454] percentage[454,457|454,456]integer right-parenthesis[457,458] semicolon[458,459] whitespace[459,462] ident[462,467] colon[467,468] whitespace[468,469] function[469,473|469,472] percentage[473,479|473,478]number whitespace[479,480] number[480,485]number whitespace[485,486] dimension[486,495|486,492|492,495]number whitespace[495,496] delim[496,497] whitespace[497,498] percentage[498,501|498,500]integer right-parenthesis[501,502] semicolon[502,503] whitespace[503,504] right-curly-bracket[504,505] whitespace[505,506] end=506
```

## parses: tree

```
Stylesheet[39,506]
  rules[0]: QualifiedRule[40,289] block[44,289]
    prelude[0]: Ident[40,43] value="foo"
    prelude[1]: Whitespace[43,44] value=" "
    declarations[0]: Declaration[48,71] name="color" name[48,53] value[55,71]
      value: Function[55,71] name="rgb" name[55,58]
        value[0]: Number[59,60] value=0 integer value[59,60]
        value[1]: Comma[60,61] value=","
        value[2]: Whitespace[61,62] value=" "
        value[3]: Number[62,65] value=128 integer value[62,65]
        value[4]: Comma[65,66] value=","
        value[5]: Whitespace[66,67] value=" "
        value[6]: Number[67,70] value=255 integer value[67,70]
    declarations[1]: Declaration[75,104] name="color" name[75,80] value[82,104]
      value: Function[82,104] name="rgba" name[82,86]
        value[0]: Number[87,88] value=0 integer value[87,88]
        value[1]: Comma[88,89] value=","
        value[2]: Whitespace[89,90] value=" "
        value[3]: Number[90,93] value=128 integer value[90,93]
        value[4]: Comma[93,94] value=","
        value[5]: Whitespace[94,95] value=" "
        value[6]: Number[95,98] value=255 integer value[95,98]
        value[7]: Comma[98,99] value=","
        value[8]: Whitespace[99,100] value=" "
        value[9]: Number[100,103] value=0.5 value[100,103]
    declarations[2]: Declaration[108,133] name="color" name[108,113] value[115,133]
      value: Function[115,133] name="hsl" name[115,118]
        value[0]: Number[119,122] value=198 integer value[119,122]
        value[1]: Comma[122,123] value=","
        value[2]: Whitespace[123,124] value=" "
        value[3]: Percentage[124,127] value=28 integer value[124,126]
        value[4]: Comma[127,128] value=","
        value[5]: Whitespace[128,129] value=" "
        value[6]: Percentage[129,132] value=50 integer value[129,131]
    declarations[3]: Declaration[137,168] name="color" name[137,142] value[144,168]
      value: Function[144,168] name="hsla" name[144,148]
        value[0]: Number[149,152] value=198 integer value[149,152]
        value[1]: Comma[152,153] value=","
        value[2]: Whitespace[153,154] value=" "
        value[3]: Percentage[154,157] value=28 integer value[154,156]
        value[4]: Comma[157,158] value=","
        value[5]: Whitespace[158,159] value=" "
        value[6]: Percentage[159,162] value=50 integer value[159,161]
        value[7]: Comma[162,163] value=","
        value[8]: Whitespace[163,164] value=" "
        value[9]: Number[164,167] value=0.5 value[164,167]
    declarations[4]: Declaration[172,209] name="color" name[172,177] value[179,209]
      value: Function[179,209] name="lab" name[179,182]
        value[0]: Percentage[183,189] value=56.29 value[183,188]
        value[1]: Whitespace[189,190] value=" "
        value[2]: Number[190,196] value=19.93 value[190,196]
        value[3]: Whitespace[196,197] value=" "
        value[4]: Number[197,202] value=16.58 value[197,202]
        value[5]: Whitespace[202,203] value=" "
        value[6]: Delim[203,204] value="/"
        value[7]: Whitespace[204,205] value=" "
        value[8]: Percentage[205,208] value=50 integer value[205,207]
    declarations[5]: Declaration[213,250] name="color" name[213,218] value[220,250]
      value: Function[220,250] name="lch" name[220,223]
        value[0]: Percentage[224,230] value=56.29 value[224,229]
        value[1]: Whitespace[230,231] value=" "
        value[2]: Number[231,236] value=19.86 value[231,236]
        value[3]: Whitespace[236,237] value=" "
        value[4]: Number[237,243] value=236.62 value[237,243]
        value[5]: Whitespace[243,244] value=" "
        value[6]: Delim[244,245] value="/"
        value[7]: Whitespace[245,246] value=" "
        value[8]: Percentage[246,249] value=50 integer value[246,248]
  rules[1]: QualifiedRule[291,505] block[295,505]
    prelude[0]: Ident[291,294] value="bar"
    prelude[1]: Whitespace[294,295] value=" "
    declarations[0]: Declaration[299,320] name="color" name[299,304] value[306,320]
      value: Function[306,320] name="rgb" name[306,309]
        value[0]: Number[310,311] value=0 integer value[310,311]
        value[1]: Whitespace[311,312] value=" "
        value[2]: Number[312,315] value=128 integer value[312,315]
        value[3]: Whitespace[315,316] value=" "
        value[4]: Number[316,319] value=255 integer value[316,319]
    declarations[1]: Declaration[324,351] name="color" name[324,329] value[331,351]
      value: Function[331,351] name="rgb" name[331,334]
        value[0]: Number[335,336] value=0 integer value[335,336]
        value[1]: Whitespace[336,337] value=" "
        value[2]: Number[337,340] value=128 integer value[337,340]
        value[3]: Whitespace[340,341] value=" "
        value[4]: Number[341,344] value=255 integer value[341,344]
        value[5]: Whitespace[344,345] value=" "
        value[6]: Delim[345,346] value="/"
        value[7]: Whitespace[346,347] value=" "
        value[8]: Percentage[347,350] value=50 integer value[347,349]
    declarations[2]: Declaration[355,381] name="color" name[355,360] value[362,381]
      value: Function[362,381] name="hsl" name[362,365]
        value[0]: Dimension[366,372] name="deg" value=198 integer name[369,372] value[366,369]
        value[1]: Whitespace[372,373] value=" "
        value[2]: Percentage[373,376] value=28 integer value[373,375]
        value[3]: Whitespace[376,377] value=" "
        value[4]: Percentage[377,380] value=50 integer value[377,379]
    declarations[3]: Declaration[385,417] name="color" name[385,390] value[392,417]
      value: Function[392,417] name="hsl" name[392,395]
        value[0]: Dimension[396,402] name="deg" value=198 integer name[399,402] value[396,399]
        value[1]: Whitespace[402,403] value=" "
        value[2]: Percentage[403,406] value=28 integer value[403,405]
        value[3]: Whitespace[406,407] value=" "
        value[4]: Percentage[407,410] value=50 integer value[407,409]
        value[5]: Whitespace[410,411] value=" "
        value[6]: Delim[411,412] value="/"
        value[7]: Whitespace[412,413] value=" "
        value[8]: Percentage[413,416] value=50 integer value[413,415]
    declarations[4]: Declaration[421,458] name="color" name[421,426] value[428,458]
      value: Function[428,458] name="lab" name[428,431]
        value[0]: Percentage[432,438] value=56.29 value[432,437]
        value[1]: Whitespace[438,439] value=" "
        value[2]: Number[439,445] value=19.93 value[439,445]
        value[3]: Whitespace[445,446] value=" "
        value[4]: Number[446,451] value=16.58 value[446,451]
        value[5]: Whitespace[451,452] value=" "
        value[6]: Delim[452,453] value="/"
        value[7]: Whitespace[453,454] value=" "
        value[8]: Percentage[454,457] value=50 integer value[454,456]
    declarations[5]: Declaration[462,502] name="color" name[462,467] value[469,502]
      value: Function[469,502] name="lch" name[469,472]
        value[0]: Percentage[473,479] value=56.29 value[473,478]
        value[1]: Whitespace[479,480] value=" "
        value[2]: Number[480,485] value=19.86 value[480,485]
        value[3]: Whitespace[485,486] value=" "
        value[4]: Dimension[486,495] name="deg" value=236.62 name[492,495] value[486,492]
        value[5]: Whitespace[495,496] value=" "
        value[6]: Delim[496,497] value="/"
        value[7]: Whitespace[497,498] value=" "
        value[8]: Percentage[498,501] value=50 integer value[498,500]
```

## prints {"mode":"beautify"}: code

```
foo {
  color: rgb(0, 128, 255);
  color: rgba(0, 128, 255, 0.5);
  color: hsl(198, 28%, 50%);
  color: hsla(198, 28%, 50%, 0.5);
  color: lab(56.29% 019.93 16.58 / 50%);
  color: lch(56.29% 19.86 236.62 / 50%);
}
bar {
  color: rgb(0 128 255);
  color: rgb(0 128 255 / 50%);
  color: hsl(198deg 28% 50%);
  color: hsl(198deg 28% 50% / 50%);
  color: lab(56.29% 019.93 16.58 / 50%);
  color: lch(56.29% 19.86 236.62deg / 50%);
}
```

## prints {"mode":"minify"}: code

```
foo{color:#5c8ea3;color:#5c8ea380;color:lab(56.29% 19.93 16.58 / 50%);color:lch(56.29% 19.86 236.62 / 50%)}bar{color:#5c8ea3;color:#5c8ea380;color:lab(56.29% 19.93 16.58 / 50%);color:lch(56.29% 19.86 236.62deg / 50%)}
```

## prints {"mode":"copy"}: code

```
/* https://www.w3.org/TR/css-color-4 */
foo {
  color: rgb(0, 128, 255);
  color: rgba(0, 128, 255, 0.5);
  color: hsl(198, 28%, 50%);
  color: hsla(198, 28%, 50%, 0.5);
  color: lab(56.29% 019.93 16.58 / 50%);
  color: lch(56.29% 19.86 236.62 / 50%);
  /* color(sRGB 0 0.50 1 / 50%); */
}

bar {
  color: rgb(0 128 255);
  color: rgb(0 128 255 / 50%);
  color: hsl(198deg 28% 50%);
  color: hsl(198deg 28% 50% / 50%);
  color: lab(56.29% 019.93 16.58 / 50%);
  color: lch(56.29% 19.86 236.62deg / 50%);
}

```
