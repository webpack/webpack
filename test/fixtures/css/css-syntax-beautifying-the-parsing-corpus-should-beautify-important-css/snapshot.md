## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,9] colon[9,10] whitespace[10,11] ident[11,20] semicolon[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] whitespace[32,33] ident[33,42] semicolon[42,43] whitespace[43,44] ident[44,49] colon[49,50] whitespace[50,51] dimension[51,54|51,52|52,54]integer whitespace[54,55] delim[55,56] ident[56,65] semicolon[65,66] whitespace[66,67] ident[67,72] colon[72,73] whitespace[73,74] ident[74,77] whitespace[77,78] delim[78,79] ident[79,88] semicolon[88,89] whitespace[89,90] ident[90,95] colon[95,96] whitespace[96,97] ident[97,100] whitespace[100,101] delim[101,102] ident[102,111] semicolon[111,112] whitespace[112,113] ident[113,118] colon[118,119] whitespace[119,120] ident[120,123] whitespace[123,124] delim[124,125] ident[125,134] semicolon[134,135] whitespace[135,136] ident[136,141] colon[141,142] whitespace[142,143] ident[143,146] whitespace[146,147] delim[147,148] ident[148,157] semicolon[157,158] whitespace[158,159] ident[159,164] colon[164,165] whitespace[165,166] ident[166,170] whitespace[170,171] delim[171,172] ident[172,181] semicolon[181,182] whitespace[182,183] ident[183,188] colon[188,189] whitespace[189,190] ident[190,195] whitespace[195,196] delim[196,197] ident[197,206] semicolon[206,207] whitespace[207,208] ident[208,214] colon[214,215] whitespace[215,216] dimension[216,220|216,218|218,220]integer whitespace[220,221] delim[221,222] ident[222,231] semicolon[231,232] whitespace[232,233] ident[233,240] colon[240,241] whitespace[241,242] dimension[242,246|242,244|244,246]integer whitespace[246,247] delim[247,248] ident[248,257] semicolon[257,258] whitespace[258,259] ident[259,264] colon[264,265] whitespace[265,266] dimension[266,271|266,269|269,271]integer whitespace[271,272] delim[272,273] ident[273,282] semicolon[282,283] whitespace[283,284] ident[284,290] colon[290,291] whitespace[291,292] dimension[292,297|292,295|295,297]integer whitespace[297,298] ident[298,307] semicolon[307,308] whitespace[308,309] ident[309,316] colon[316,317] whitespace[317,318] number[318,319]integer whitespace[319,320] string[320,322|321,321] whitespace[322,323] delim[323,324] ident[324,333] semicolon[333,334] whitespace[334,335] ident[335,342] colon[342,343] whitespace[343,344] dimension[344,347|344,345|345,347]integer whitespace[347,348] delim[348,349] ident[349,358] semicolon[358,359] whitespace[359,360] ident[360,364] colon[364,365] whitespace[365,366] ident[366,369] whitespace[369,370] delim[370,371] ident[371,380] semicolon[380,381] whitespace[381,382] ident[382,387] colon[387,388] whitespace[388,389] ident[389,392] whitespace[392,393] delim[393,394] ident[394,403] semicolon[403,404] whitespace[404,405] right-curly-bracket[405,406] comment[406,417|408,415|406,408]/* comment[417,428|419,426|417,419]/* end=428
```

## parses: tree

```
Stylesheet[0,428]
  rules: QualifiedRule[0,406] block[3,406]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,20] name="prop" name[5,9] value[11,20]
      value: Ident[11,20] value="important"
    declarations[1]: Declaration[22,42] name="color" name[22,27] value[29,42]
      value[0]: Ident[29,32] value="red"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Ident[33,42] value="important"
    declarations[2]: Declaration[44,65] name="width" important name[44,49] value[51,54]
      value: Dimension[51,54] name="px" value=1 integer name[52,54] value[51,52]
    declarations[3]: Declaration[67,88] name="color" important name[67,72] value[74,77]
      value: Ident[74,77] value="red"
    declarations[4]: Declaration[90,111] name="color" important name[90,95] value[97,100]
      value: Ident[97,100] value="red"
    declarations[5]: Declaration[113,134] name="color" important name[113,118] value[120,123]
      value: Ident[120,123] value="red"
    declarations[6]: Declaration[136,157] name="color" important name[136,141] value[143,146]
      value: Ident[143,146] value="red"
    declarations[7]: Declaration[159,181] name="color" important name[159,164] value[166,170]
      value: Ident[166,170] value="blue"
    declarations[8]: Declaration[183,206] name="color" important name[183,188] value[190,195]
      value: Ident[190,195] value="white"
    declarations[9]: Declaration[208,231] name="margin" important name[208,214] value[216,220]
      value: Dimension[216,220] name="px" value=10 integer name[218,220] value[216,218]
    declarations[10]: Declaration[233,257] name="padding" important name[233,240] value[242,246]
      value: Dimension[242,246] name="px" value=20 integer name[244,246] value[242,244]
    declarations[11]: Declaration[259,282] name="width" important name[259,264] value[266,271]
      value: Dimension[266,271] name="px" value=100 integer name[269,271] value[266,269]
    declarations[12]: Declaration[284,307] name="height" name[284,290] value[292,307]
      value[0]: Dimension[292,297] name="px" value=100 integer name[295,297] value[292,295]
      value[1]: Whitespace[297,298] value=" "
      value[2]: Ident[298,307] value="important"
    declarations[13]: Declaration[309,333] name="z-index" important name[309,316] value[318,322]
      value[0]: Number[318,319] value=1 integer value[318,319]
      value[1]: Whitespace[319,320] value=" "
      value[2]: String[320,322] value[321,321]
    declarations[14]: Declaration[335,358] name="padding" important name[335,342] value[344,347]
      value: Dimension[344,347] name="px" value=1 integer name[345,347] value[344,345]
    declarations[15]: Declaration[360,380] name="prop" important name[360,364] value[366,369]
      value: Ident[366,369] value="red"
    declarations[16]: Declaration[382,403] name="color" important name[382,387] value[389,392]
      value: Ident[389,392] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  prop: important;
  color: red important;
  width: 1px !important;
  color: red !important;
  color: red !important;
  color: red !important;
  color: red !important;
  color: blue !important;
  color: white !important;
  margin: 10px !important;
  padding: 20px !important;
  width: 100px !important;
  height: 100px important;
  z-index: 1 "" !important;
  padding: 1px !important;
  prop: red !important;
  color: red !important;
} /*! test */ /*! test */

```

## prints {"mode":"minify"}: code

```
.a{prop:important;color:red important;margin:10px!important;width:100px!important;height:100px important;z-index:1""!important;padding:1px!important;prop:red!important;color:red!important}/*! test *//*! test */
```

## prints {"mode":"copy"}: code

```
.a {
prop: important;
color: red important;
width: 1px !important;
color: red !important;
color: red !important;
color: red !important;
color: red !important;
color: blue !important;
color: white !important;
margin: 10px !important;
padding: 20px !important;
width: 100px !important;
height: 100px important;
z-index: 1 "" !important;
padding: 1px !important;
prop: red !important;
color: red !important;
}/*! test *//*! test */
```
