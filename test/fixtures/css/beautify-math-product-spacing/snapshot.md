## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] function[11,16|11,15] percentage[16,20|16,19]integer delim[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] ident[25,31] colon[31,32] function[32,37|32,36] percentage[37,41|37,40]integer delim[41,42] number[42,43]integer right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] ident[46,53] colon[53,54] function[54,59|54,58] left-parenthesis[59,60] dimension[60,63|60,61|61,63]integer delim[63,64] number[64,65]integer right-parenthesis[65,66] delim[66,67] number[67,68]integer right-parenthesis[68,69] semicolon[69,70] whitespace[70,71] ident[71,77] colon[77,78] function[78,83|78,82] dimension[83,86|83,84|84,86]integer whitespace[86,87] delim[87,88] whitespace[88,89] number[89,90]integer delim[90,91] number[91,92]integer right-parenthesis[92,93] semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] whitespace[96,97] delim[97,98] ident[98,99] whitespace[99,100] left-curly-bracket[100,101] whitespace[101,102] ident[102,107] colon[107,108] function[108,113|108,112] percentage[113,117|113,116]integer whitespace[117,118] delim[118,119] whitespace[119,120] dimension[120,123|120,121|121,123]integer delim[123,124] number[124,125]integer right-parenthesis[125,126] semicolon[126,127] whitespace[127,128] ident[128,134] colon[134,135] function[135,139|135,138] dimension[139,143|139,141|141,143]integer comma[143,144] function[144,149|144,148] percentage[149,153|149,152]integer delim[153,154] number[154,155]integer right-parenthesis[155,156] right-parenthesis[156,157] semicolon[157,158] whitespace[158,159] ident[159,166] colon[166,167] function[167,172|167,171] dimension[172,175|172,173|173,175]integer comment[175,188|177,186|175,177]/* delim[188,189] comment[189,201|191,199|189,191]/* number[201,202]integer right-parenthesis[202,203] semicolon[203,204] whitespace[204,205] right-curly-bracket[205,206] whitespace[206,207] delim[207,208] ident[208,216] whitespace[216,217] left-curly-bracket[217,218] whitespace[218,219] ident[219,224] colon[224,225] function[225,230|225,229] function[230,234|230,233] ident[234,240] right-parenthesis[240,241] delim[241,242] number[242,243]integer right-parenthesis[243,244] semicolon[244,245] whitespace[245,246] ident[246,252] colon[252,253] function[253,258|253,257] function[258,262|258,261] ident[262,268] right-parenthesis[268,269] delim[269,270] number[270,271]integer right-parenthesis[271,272] semicolon[272,273] whitespace[273,274] right-curly-bracket[274,275] whitespace[275,276] delim[276,277] ident[277,283] whitespace[283,284] left-curly-bracket[284,285] whitespace[285,286] ident[286,293] colon[293,294] function[294,299|294,298] percentage[299,303|299,302]integer delim[303,304] number[304,305]integer right-parenthesis[305,306] semicolon[306,307] whitespace[307,308] ident[308,313] colon[313,314] function[314,318|314,317] ident[318,325] comma[325,326] function[326,331|326,330] percentage[331,335|331,334]integer delim[335,336] number[336,337]integer right-parenthesis[337,338] right-parenthesis[338,339] semicolon[339,340] whitespace[340,341] ident[341,347] colon[347,348] function[348,355|348,354] dimension[355,358|355,356|356,358]integer delim[358,359] number[359,360]integer right-parenthesis[360,361] semicolon[361,362] whitespace[362,363] right-curly-bracket[363,364] whitespace[364,365] delim[365,366] ident[366,373] whitespace[373,374] left-curly-bracket[374,375] whitespace[375,376] ident[376,381] colon[381,382] function[382,387|382,386] dimension[387,390|387,388|388,390]integer dimension[390,394|390,392|392,394]integer right-parenthesis[394,395] semicolon[395,396] whitespace[396,397] ident[397,403] colon[403,404] function[404,409|404,408] dimension[409,412|409,410|410,412]integer whitespace[412,413] delim[413,414] whitespace[414,415] delim[415,416] whitespace[416,417] number[417,418]integer right-parenthesis[418,419] semicolon[419,420] whitespace[420,421] ident[421,428] colon[428,429] function[429,434|429,433] dimension[434,437|434,435|435,437]integer whitespace[437,438] delim[438,439] right-parenthesis[439,440] semicolon[440,441] whitespace[441,442] right-curly-bracket[442,443] whitespace[443,444] delim[444,445] ident[445,451] whitespace[451,452] left-curly-bracket[452,453] whitespace[453,454] ident[454,459] colon[459,460] function[460,465|460,464] left-parenthesis[465,466] number[466,467]integer whitespace[467,468] number[468,469]integer right-parenthesis[469,470] delim[470,471] dimension[471,474|471,472|472,474]integer right-parenthesis[474,475] semicolon[475,476] whitespace[476,477] ident[477,483] colon[483,484] function[484,492|484,491] function[492,497|492,496] function[497,502|497,501] dimension[502,505|502,503|503,505]integer delim[505,506] number[506,507]integer right-parenthesis[507,508] delim[508,509] number[509,510]integer right-parenthesis[510,511] right-parenthesis[511,512] semicolon[512,513] whitespace[513,514] ident[514,521] colon[521,522] function[522,527|522,526] ident[527,529] delim[529,530] number[530,531]integer right-parenthesis[531,532] semicolon[532,533] whitespace[533,534] right-curly-bracket[534,535] whitespace[535,536] end=536
```

## parses: tree

```
Stylesheet[0,536]
  rules[0]: QualifiedRule[0,96] block[3,96]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,23] name="width" name[5,10] value[11,23]
      value: Function[11,23] name="calc" name[11,15]
        value[0]: Percentage[16,20] value=100 integer value[16,19]
        value[1]: Delim[20,21] value="*"
        value[2]: Number[21,22] value=2 integer value[21,22]
    declarations[1]: Declaration[25,44] name="height" name[25,31] value[32,44]
      value: Function[32,44] name="calc" name[32,36]
        value[0]: Percentage[37,41] value=100 integer value[37,40]
        value[1]: Delim[41,42] value="/"
        value[2]: Number[42,43] value=2 integer value[42,43]
    declarations[2]: Declaration[46,69] name="padding" name[46,53] value[54,69]
      value: Function[54,69] name="calc" name[54,58]
        value[0]: SimpleBlock[59,66] value="("
          value[0]: Dimension[60,63] name="px" value=1 integer name[61,63] value[60,61]
          value[1]: Delim[63,64] value="*"
          value[2]: Number[64,65] value=2 integer value[64,65]
        value[1]: Delim[66,67] value="/"
        value[2]: Number[67,68] value=2 integer value[67,68]
    declarations[3]: Declaration[71,93] name="margin" name[71,77] value[78,93]
      value: Function[78,93] name="calc" name[78,82]
        value[0]: Dimension[83,86] name="px" value=1 integer name[84,86] value[83,84]
        value[1]: Whitespace[86,87] value=" "
        value[2]: Delim[87,88] value="*"
        value[3]: Whitespace[88,89] value=" "
        value[4]: Number[89,90] value=2 integer value[89,90]
        value[5]: Delim[90,91] value="/"
        value[6]: Number[91,92] value=2 integer value[91,92]
  rules[1]: QualifiedRule[97,206] block[100,206]
    prelude[0]: Delim[97,98] value="."
    prelude[1]: Ident[98,99] value="b"
    prelude[2]: Whitespace[99,100] value=" "
    declarations[0]: Declaration[102,126] name="width" name[102,107] value[108,126]
      value: Function[108,126] name="calc" name[108,112]
        value[0]: Percentage[113,117] value=100 integer value[113,116]
        value[1]: Whitespace[117,118] value=" "
        value[2]: Delim[118,119] value="-"
        value[3]: Whitespace[119,120] value=" "
        value[4]: Dimension[120,123] name="px" value=1 integer name[121,123] value[120,121]
        value[5]: Delim[123,124] value="*"
        value[6]: Number[124,125] value=2 integer value[124,125]
    declarations[1]: Declaration[128,157] name="height" name[128,134] value[135,157]
      value: Function[135,157] name="min" name[135,138]
        value[0]: Dimension[139,143] name="px" value=10 integer name[141,143] value[139,141]
        value[1]: Comma[143,144] value=","
        value[2]: Function[144,156] name="calc" name[144,148]
          value[0]: Percentage[149,153] value=100 integer value[149,152]
          value[1]: Delim[153,154] value="/"
          value[2]: Number[154,155] value=2 integer value[154,155]
    declarations[2]: Declaration[159,203] name="padding" name[159,166] value[167,203]
      value: Function[167,203] name="calc" name[167,171]
        value[0]: Dimension[172,175] name="px" value=1 integer name[173,175] value[172,173]
        value[1]: Delim[188,189] value="*"
        value[2]: Number[201,202] value=2 integer value[201,202]
  rules[2]: QualifiedRule[207,275] block[217,275]
    prelude[0]: Delim[207,208] value="."
    prelude[1]: Ident[208,216] value="variable"
    prelude[2]: Whitespace[216,217] value=" "
    declarations[0]: Declaration[219,244] name="width" name[219,224] value[225,244]
      value: Function[225,244] name="calc" name[225,229]
        value[0]: Function[230,241] name="var" name[230,233]
          value: Ident[234,240] value="--size"
        value[1]: Delim[241,242] value="*"
        value[2]: Number[242,243] value=2 integer value[242,243]
    declarations[1]: Declaration[246,272] name="height" name[246,252] value[253,272]
      value: Function[253,272] name="calc" name[253,257]
        value[0]: Function[258,269] name="var" name[258,261]
          value: Ident[262,268] value="--size"
        value[1]: Delim[269,270] value="/"
        value[2]: Number[270,271] value=2 integer value[270,271]
  rules[3]: QualifiedRule[276,364] block[284,364]
    prelude[0]: Delim[276,277] value="."
    prelude[1]: Ident[277,283] value="opaque"
    prelude[2]: Whitespace[283,284] value=" "
    declarations[0]: Declaration[286,306] name="--value" name[286,293] value[294,306]
      value: Function[294,306] name="calc" name[294,298]
        value[0]: Percentage[299,303] value=100 integer value[299,302]
        value[1]: Delim[303,304] value="*"
        value[2]: Number[304,305] value=2 integer value[304,305]
    declarations[1]: Declaration[308,339] name="width" name[308,313] value[314,339]
      value: Function[314,339] name="var" name[314,317]
        value[0]: Ident[318,325] value="--value"
        value[1]: Comma[325,326] value=","
        value[2]: Function[326,338] name="calc" name[326,330]
          value[0]: Percentage[331,335] value=100 integer value[331,334]
          value[1]: Delim[335,336] value="*"
          value[2]: Number[336,337] value=2 integer value[336,337]
    declarations[2]: Declaration[341,361] name="result" name[341,347] value[348,361]
      value: Function[348,361] name="future" name[348,354]
        value[0]: Dimension[355,358] name="px" value=1 integer name[356,358] value[355,356]
        value[1]: Delim[358,359] value="*"
        value[2]: Number[359,360] value=2 integer value[359,360]
  rules[4]: QualifiedRule[365,443] block[374,443]
    prelude[0]: Delim[365,366] value="."
    prelude[1]: Ident[366,373] value="invalid"
    prelude[2]: Whitespace[373,374] value=" "
    declarations[0]: Declaration[376,395] name="width" name[376,381] value[382,395]
      value: Function[382,395] name="calc" name[382,386]
        value[0]: Dimension[387,390] name="px" value=1 integer name[388,390] value[387,388]
        value[1]: Dimension[390,394] name="px" value=2 integer name[392,394] value[390,392]
    declarations[1]: Declaration[397,419] name="height" name[397,403] value[404,419]
      value: Function[404,419] name="calc" name[404,408]
        value[0]: Dimension[409,412] name="px" value=1 integer name[410,412] value[409,410]
        value[1]: Whitespace[412,413] value=" "
        value[2]: Delim[413,414] value="*"
        value[3]: Whitespace[414,415] value=" "
        value[4]: Delim[415,416] value="/"
        value[5]: Whitespace[416,417] value=" "
        value[6]: Number[417,418] value=2 integer value[417,418]
    declarations[2]: Declaration[421,440] name="padding" name[421,428] value[429,440]
      value: Function[429,440] name="calc" name[429,433]
        value[0]: Dimension[434,437] name="px" value=1 integer name[435,437] value[434,435]
        value[1]: Whitespace[437,438] value=" "
        value[2]: Delim[438,439] value="/"
  rules[5]: QualifiedRule[444,535] block[452,535]
    prelude[0]: Delim[444,445] value="."
    prelude[1]: Ident[445,451] value="nested"
    prelude[2]: Whitespace[451,452] value=" "
    declarations[0]: Declaration[454,475] name="width" name[454,459] value[460,475]
      value: Function[460,475] name="calc" name[460,464]
        value[0]: SimpleBlock[465,470] value="("
          value[0]: Number[466,467] value=2 integer value[466,467]
          value[1]: Whitespace[467,468] value=" "
          value[2]: Number[468,469] value=3 integer value[468,469]
        value[1]: Delim[470,471] value="*"
        value[2]: Dimension[471,474] name="px" value=4 integer name[472,474] value[471,472]
    declarations[1]: Declaration[477,512] name="height" name[477,483] value[484,512]
      value: Function[484,512] name="mystery" name[484,491]
        value: Function[492,511] name="calc" name[492,496]
          value[0]: Function[497,508] name="calc" name[497,501]
            value[0]: Dimension[502,505] name="px" value=1 integer name[503,505] value[502,503]
            value[1]: Delim[505,506] value="*"
            value[2]: Number[506,507] value=2 integer value[506,507]
          value[1]: Delim[508,509] value="/"
          value[2]: Number[509,510] value=3 integer value[509,510]
    declarations[2]: Declaration[514,532] name="padding" name[514,521] value[522,532]
      value: Function[522,532] name="calc" name[522,526]
        value[0]: Ident[527,529] value="pi"
        value[1]: Delim[529,530] value="*"
        value[2]: Number[530,531] value=2 integer value[530,531]
```

## prints {"mode":"beautify"}: code

```
.a {
  width: calc(100% * 2);
  height: calc(100% / 2);
  padding: calc((1px * 2) / 2);
  margin: calc(1px * 2 / 2);
}
.b {
  width: calc(100% - 1px * 2);
  height: min(10px, calc(100% / 2));
  padding: calc(1px/* PRODUCT */*/* NUMBER */2);
}
.variable {
  width: calc(var(--size) * 2);
  height: calc(var(--size) / 2);
}
.opaque {
  --value: calc(100%*2);
  width: var(--value, calc(100%*2));
  result: future(1px * 2);
}
.invalid {
  width: calc(1px +2px);
  height: calc(1px * / 2);
  padding: calc(1px /);
}
.nested {
  width: calc((2 3)*4px);
  height: mystery(calc(calc(1px*2)/3));
  padding: calc(pi * 2);
}

```

## prints {"mode":"minify"}: code

```
.a{width:200%;height:50%;margin:1px;padding:1px}.b{width:calc(100% - 2px);height:min(10px,50%);padding:2px}.variable{width:calc(var(--size)*2);height:calc(var(--size)/2)}.opaque{--value:calc(100%*2);width:var(--value,200%);result:future(1px*2)}.invalid{width:calc(1px 2px);height:calc(1px*/2);padding:calc(1px/)}.nested{width:calc((2 3)*4px);height:mystery(calc(2px/3));padding:6.2831853}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
.a {
    width: calc(100% * 2);
    height: calc(100% / 2);
    padding: calc((1px * 2) / 2);
    margin: calc(1px * 2 / 2);
}
.b {
    width: calc(100% - 1px * 2);
    height: min(10px, calc(100% / 2));
    padding: calc(1px/* PRODUCT */*/* NUMBER */2);
}
.variable {
    width: calc(var(--size) * 2);
    height: calc(var(--size) / 2);
}
.opaque {
    --value: calc(100%*2);
    width: var(--value, calc(100%*2));
    result: future(1px * 2);
}
.invalid {
    width: calc(1px +2px);
    height: calc(1px * / 2);
    padding: calc(1px /);
}
.nested {
    width: calc((2 3)*4px);
    height: mystery(
        calc(calc(1px*2)/3)
    );
    padding: calc(pi * 2);
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.a {
  width: calc(100% * 2);
  height: calc(100% / 2);
  padding: calc((1px * 2) / 2);
  margin: calc(1px * 2 / 2);
}
.b {
  width: calc(100% - 1px * 2);
  height: min(10px, calc(100% / 2));
  padding: calc(1px * 2);
}
.variable {
  width: calc(var(--size) * 2);
  height: calc(var(--size) / 2);
}
.opaque {
  --value: calc(100%*2);
  width: var(--value, calc(100%*2));
  result: future(1px * 2);
}
.invalid {
  width: calc(1px +2px);
  height: calc(1px * / 2);
  padding: calc(1px /);
}
.nested {
  width: calc((2 3)*4px);
  height: mystery(calc(calc(1px*2)/3));
  padding: calc(pi * 2);
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.a{width:200%;height:50%;margin:1px;padding:1px}.b{width:calc(100% - 2px);height:min(10px,50%);padding:2px}.variable{width:calc(var(--size)*2);height:calc(var(--size)/2)}.opaque{--value:calc(100%*2);width:var(--value,200%);result:future(1px*2)}.invalid{width:calc(1px 2px);height:calc(1px*/2);padding:calc(1px/)}.nested{width:calc((2 3)*4px);height:mystery(calc(2px/3));padding:6.2831853}
```

## prints {"mode":"copy"}: code

```
.a { width:calc(100%*2); height:calc(100%/2); padding:calc((1px*2)/2); margin:calc(1px * 2/2); }
.b { width:calc(100% - 1px*2); height:min(10px,calc(100%/2)); padding:calc(1px/* PRODUCT */*/* NUMBER */2); }
.variable { width:calc(var(--size)*2); height:calc(var(--size)/2); }
.opaque { --value:calc(100%*2); width:var(--value,calc(100%*2)); result:future(1px*2); }
.invalid { width:calc(1px+2px); height:calc(1px * / 2); padding:calc(1px /); }
.nested { width:calc((2 3)*4px); height:mystery(calc(calc(1px*2)/3)); padding:calc(pi*2); }

```
