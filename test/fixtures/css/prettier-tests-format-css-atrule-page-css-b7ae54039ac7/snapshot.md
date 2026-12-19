## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,12] ident[12,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] at-keyword[27,32|28,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,41] colon[41,42] whitespace[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] at-keyword[50,55|51,55] left-curly-bracket[55,56] whitespace[56,57] ident[57,63] colon[63,64] whitespace[64,65] dimension[65,68|65,66|66,68]integer semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] at-keyword[72,77|73,77] whitespace[77,79] left-curly-bracket[79,80] whitespace[80,85] ident[85,91] colon[91,92] whitespace[92,93] dimension[93,96|93,94|94,96]integer semicolon[96,97] whitespace[97,98] right-curly-bracket[98,99] whitespace[99,100] at-keyword[100,105|101,105] whitespace[105,106] left-curly-bracket[106,107] whitespace[107,108] ident[108,114] whitespace[114,115] colon[115,116] whitespace[116,117] dimension[117,120|117,118|118,120]integer whitespace[120,121] semicolon[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] at-keyword[125,130|126,130] whitespace[130,132] left-curly-bracket[132,133] whitespace[133,135] ident[135,141] whitespace[141,142] colon[142,143] whitespace[143,145] dimension[145,148|145,146|146,148]integer whitespace[148,150] semicolon[150,151] whitespace[151,153] right-curly-bracket[153,154] whitespace[154,155] at-keyword[155,160|156,160] whitespace[160,161] colon[161,162] ident[162,167] whitespace[167,168] left-curly-bracket[168,169] whitespace[169,174] ident[174,180] colon[180,181] whitespace[181,182] dimension[182,185|182,183|183,185]integer semicolon[185,186] whitespace[186,187] right-curly-bracket[187,188] whitespace[188,189] at-keyword[189,194|190,194] whitespace[194,195] colon[195,196] ident[196,201] whitespace[201,202] left-curly-bracket[202,203] whitespace[203,204] ident[204,210] colon[210,211] whitespace[211,212] dimension[212,215|212,213|213,215]integer semicolon[215,216] whitespace[216,217] right-curly-bracket[217,218] whitespace[218,219] at-keyword[219,224|220,224] whitespace[224,225] colon[225,226] ident[226,231] left-curly-bracket[231,232] whitespace[232,237] ident[237,243] colon[243,244] whitespace[244,245] dimension[245,248|245,246|246,248]integer semicolon[248,249] whitespace[249,250] right-curly-bracket[250,251] whitespace[251,252] at-keyword[252,257|253,257] whitespace[257,259] colon[259,260] ident[260,265] whitespace[265,267] left-curly-bracket[267,268] whitespace[268,273] ident[273,279] colon[279,280] whitespace[280,281] dimension[281,284|281,282|282,284]integer semicolon[284,285] whitespace[285,286] right-curly-bracket[286,287] whitespace[287,288] at-keyword[288,293|289,293] whitespace[293,294] colon[294,295] ident[295,300] whitespace[300,301] left-curly-bracket[301,302] whitespace[302,303] ident[303,309] whitespace[309,310] colon[310,311] whitespace[311,312] dimension[312,315|312,313|313,315]integer whitespace[315,316] semicolon[316,317] whitespace[317,318] right-curly-bracket[318,319] whitespace[319,320] at-keyword[320,325|321,325] whitespace[325,327] colon[327,328] ident[328,333] whitespace[333,335] left-curly-bracket[335,336] whitespace[336,338] ident[338,344] whitespace[344,346] colon[346,347] whitespace[347,349] dimension[349,352|349,350|350,352]integer whitespace[352,354] semicolon[354,355] whitespace[355,357] right-curly-bracket[357,358] whitespace[358,359] at-keyword[359,364|360,364] whitespace[364,365] ident[365,373] whitespace[373,374] left-curly-bracket[374,375] whitespace[375,380] ident[380,384] colon[384,385] whitespace[385,386] ident[386,388] whitespace[388,389] ident[389,397] semicolon[397,398] whitespace[398,399] right-curly-bracket[399,400] whitespace[400,402] at-keyword[402,407|403,407] colon[407,408] ident[408,413] whitespace[413,414] left-curly-bracket[414,415] whitespace[415,418] ident[418,431] colon[431,432] whitespace[432,433] ident[433,437] whitespace[437,438] number[438,439]integer semicolon[439,440] whitespace[440,441] right-curly-bracket[441,442] whitespace[442,443] end=443
```

## parses: tree

```
Stylesheet[0,443]
  rules[0]: AtRule[0,26] name="page" name[1,5] block[6,26]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[12,23] name="margin" name[12,18] value[20,23]
      value: Dimension[20,23] name="cm" value=1 integer name[21,23] value[20,21]
  rules[1]: AtRule[27,49] name="page" name[28,32] block[33,49]
    prelude: Whitespace[32,33] value=" "
    declarations: Declaration[35,46] name="margin" name[35,41] value[43,46]
      value: Dimension[43,46] name="cm" value=1 integer name[44,46] value[43,44]
  rules[2]: AtRule[50,71] name="page" name[51,55] block[55,71]
    declarations: Declaration[57,68] name="margin" name[57,63] value[65,68]
      value: Dimension[65,68] name="cm" value=1 integer name[66,68] value[65,66]
  rules[3]: AtRule[72,99] name="page" name[73,77] block[79,99]
    prelude: Whitespace[77,79] value="  "
    declarations: Declaration[85,96] name="margin" name[85,91] value[93,96]
      value: Dimension[93,96] name="cm" value=1 integer name[94,96] value[93,94]
  rules[4]: AtRule[100,124] name="page" name[101,105] block[106,124]
    prelude: Whitespace[105,106] value="\n"
    declarations: Declaration[108,121] name="margin" name[108,114] value[117,120]
      value: Dimension[117,120] name="cm" value=1 integer name[118,120] value[117,118]
  rules[5]: AtRule[125,154] name="page" name[126,130] block[132,154]
    prelude: Whitespace[130,132] value="\n\n"
    declarations: Declaration[135,150] name="margin" name[135,141] value[145,148]
      value: Dimension[145,148] name="cm" value=1 integer name[146,148] value[145,146]
  rules[6]: AtRule[155,188] name="page" name[156,160] block[168,188]
    prelude[0]: Whitespace[160,161] value=" "
    prelude[1]: Colon[161,162] value=":"
    prelude[2]: Ident[162,167] value="first"
    prelude[3]: Whitespace[167,168] value=" "
    declarations: Declaration[174,185] name="margin" name[174,180] value[182,185]
      value: Dimension[182,185] name="cm" value=2 integer name[183,185] value[182,183]
  rules[7]: AtRule[189,218] name="page" name[190,194] block[202,218]
    prelude[0]: Whitespace[194,195] value=" "
    prelude[1]: Colon[195,196] value=":"
    prelude[2]: Ident[196,201] value="first"
    prelude[3]: Whitespace[201,202] value=" "
    declarations: Declaration[204,215] name="margin" name[204,210] value[212,215]
      value: Dimension[212,215] name="cm" value=2 integer name[213,215] value[212,213]
  rules[8]: AtRule[219,251] name="page" name[220,224] block[231,251]
    prelude[0]: Whitespace[224,225] value=" "
    prelude[1]: Colon[225,226] value=":"
    prelude[2]: Ident[226,231] value="first"
    declarations: Declaration[237,248] name="margin" name[237,243] value[245,248]
      value: Dimension[245,248] name="cm" value=2 integer name[246,248] value[245,246]
  rules[9]: AtRule[252,287] name="page" name[253,257] block[267,287]
    prelude[0]: Whitespace[257,259] value="  "
    prelude[1]: Colon[259,260] value=":"
    prelude[2]: Ident[260,265] value="first"
    prelude[3]: Whitespace[265,267] value="  "
    declarations: Declaration[273,284] name="margin" name[273,279] value[281,284]
      value: Dimension[281,284] name="cm" value=2 integer name[282,284] value[281,282]
  rules[10]: AtRule[288,319] name="page" name[289,293] block[301,319]
    prelude[0]: Whitespace[293,294] value="\n"
    prelude[1]: Colon[294,295] value=":"
    prelude[2]: Ident[295,300] value="first"
    prelude[3]: Whitespace[300,301] value="\n"
    declarations: Declaration[303,316] name="margin" name[303,309] value[312,315]
      value: Dimension[312,315] name="cm" value=2 integer name[313,315] value[312,313]
  rules[11]: AtRule[320,358] name="page" name[321,325] block[335,358]
    prelude[0]: Whitespace[325,327] value="\n\n"
    prelude[1]: Colon[327,328] value=":"
    prelude[2]: Ident[328,333] value="first"
    prelude[3]: Whitespace[333,335] value="\n\n"
    declarations: Declaration[338,354] name="margin" name[338,344] value[349,352]
      value: Dimension[349,352] name="cm" value=2 integer name[350,352] value[349,350]
  rules[12]: AtRule[359,400] name="page" name[360,364] block[374,400]
    prelude[0]: Whitespace[364,365] value=" "
    prelude[1]: Ident[365,373] value="vertical"
    prelude[2]: Whitespace[373,374] value=" "
    declarations: Declaration[380,397] name="size" name[380,384] value[386,397]
      value[0]: Ident[386,388] value="A4"
      value[1]: Whitespace[388,389] value=" "
      value[2]: Ident[389,397] value="portrait"
  rules[13]: AtRule[402,442] name="page" name[403,407] block[414,442]
    prelude[0]: Colon[407,408] value=":"
    prelude[1]: Ident[408,413] value="first"
    prelude[2]: Whitespace[413,414] value="\n"
    declarations: Declaration[418,439] name="counter-reset" name[418,431] value[433,439]
      value[0]: Ident[433,437] value="page"
      value[1]: Whitespace[437,438] value=" "
      value[2]: Number[438,439] value=1 integer value[438,439]
```

## prints {"mode":"beautify"}: code

```
@page {
  margin: 1cm;
}
@page {
  margin: 1cm;
}
@page {
  margin: 1cm;
}
@page {
  margin: 1cm;
}
@page {
  margin: 1cm;
}
@page {
  margin: 1cm;
}
@page :first {
  margin: 2cm;
}
@page :first {
  margin: 2cm;
}
@page :first {
  margin: 2cm;
}
@page :first {
  margin: 2cm;
}
@page :first {
  margin: 2cm;
}
@page :first {
  margin: 2cm;
}
@page vertical {
  size: a4 portrait;
}

@page:first {
  counter-reset: page 1;
}

```

## prints {"mode":"minify"}: code

```
@page{margin:1cm}@page{margin:1cm}@page{margin:1cm}@page{margin:1cm}@page{margin:1cm}@page{margin:1cm}@page :first{margin:2cm}@page :first{margin:2cm}@page :first{margin:2cm}@page :first{margin:2cm}@page :first{margin:2cm}@page :first{margin:2cm}@page vertical{size:a4 portrait}@page:first{counter-reset:page 1}
```

## prints {"mode":"copy"}: code

```
@page {
    margin: 1cm;
}
@page {
margin: 1cm;
}
@page{
margin: 1cm;
}
@page  {
    margin: 1cm;
}
@page
{
margin
:
1cm
;
}
@page

{

margin
:

1cm

;

}
@page :first {
    margin: 2cm;
}
@page :first {
margin: 2cm;
}
@page :first{
    margin: 2cm;
}
@page  :first  {
    margin: 2cm;
}
@page
:first
{
margin
:
2cm
;
}
@page

:first

{

margin

:

2cm

;

}
@page vertical {
    size: A4 portrait;
}

@page:first
{
  counter-reset: page 1;
}

```
