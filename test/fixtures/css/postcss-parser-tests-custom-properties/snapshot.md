## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] ident[10,18] colon[18,19] whitespace[19,20] number[20,21]integer semicolon[21,22] whitespace[22,25] ident[25,31] colon[31,32] whitespace[32,33] dimension[33,38|33,36|36,38]integer semicolon[38,39] whitespace[39,42] ident[42,49] colon[49,50] whitespace[50,51] hash[51,55|52,55] semicolon[55,56] whitespace[56,60] ident[60,70] colon[70,71] whitespace[71,72] function[72,77|72,76] number[77,78]integer whitespace[78,79] delim[79,80] whitespace[80,81] number[81,82]integer right-parenthesis[82,83] semicolon[83,84] whitespace[84,87] ident[87,97] colon[97,98] whitespace[98,99] function[99,103|99,102] ident[103,109] right-parenthesis[109,110] semicolon[110,111] whitespace[111,115] ident[115,123] colon[123,124] whitespace[124,125] string[125,147|126,146] semicolon[147,148] whitespace[148,151] ident[151,159] colon[159,160] whitespace[160,161] string[161,183|162,182] semicolon[183,184] whitespace[184,188] ident[188,202] colon[202,203] whitespace[203,204] left-square-bracket[204,205] number[205,206]integer comma[206,207] whitespace[207,208] number[208,209]integer comma[209,210] whitespace[210,211] number[211,212]integer right-square-bracket[212,213] semicolon[213,214] whitespace[214,217] ident[217,230] colon[230,231] whitespace[231,232] left-parenthesis[232,233] number[233,234]integer comma[234,235] whitespace[235,236] number[236,237]integer comma[237,238] whitespace[238,239] number[239,240]integer right-parenthesis[240,241] semicolon[241,242] whitespace[242,246] ident[246,254] colon[254,255] whitespace[255,256] semicolon[256,257] whitespace[257,260] ident[260,268] colon[268,269] whitespace[269,270] comment[270,274|272,272|270,272]/* semicolon[274,275] whitespace[275,278] ident[278,286] colon[286,287] whitespace[287,288] delim[288,289] ident[289,298] semicolon[298,299] whitespace[299,302] ident[302,310] colon[310,311] comment[311,315|313,313|311,313]/* whitespace[315,316] delim[316,317] ident[317,326] semicolon[326,327] whitespace[327,330] ident[330,338] colon[338,339] comment[339,343|341,341|339,341]/* whitespace[343,344] semicolon[344,345] whitespace[345,349] ident[349,364] colon[364,365] whitespace[365,366] left-curly-bracket[366,367] number[367,368]integer comma[368,369] whitespace[369,370] number[370,371]integer comma[371,372] whitespace[372,373] number[373,374]integer right-curly-bracket[374,375] semicolon[375,376] whitespace[376,379] ident[379,385] colon[385,386] whitespace[386,387] left-square-bracket[387,388] number[388,389]integer comma[389,390] whitespace[390,391] string[391,394|392,393] comma[394,395] whitespace[395,396] left-curly-bracket[396,397] string[397,404|398,403] colon[404,405] whitespace[405,406] left-curly-bracket[406,407] string[407,410|408,409] colon[410,411] number[411,412]integer right-curly-bracket[412,413] right-curly-bracket[413,414] comma[414,415] whitespace[415,416] left-square-bracket[416,417] number[417,418]integer right-square-bracket[418,419] right-square-bracket[419,420] semicolon[420,421] whitespace[421,424] ident[424,436] colon[436,437] whitespace[437,438] function[438,447|438,446] ident[447,451] right-parenthesis[451,452] whitespace[452,453] left-curly-bracket[453,454] whitespace[454,455] ident[455,462] delim[462,463] function[463,467|463,466] ident[467,471] right-parenthesis[471,472] whitespace[472,473] right-curly-bracket[473,474] semicolon[474,475] whitespace[475,476] right-curly-bracket[476,477] whitespace[477,479] colon[479,480] ident[480,484] left-curly-bracket[484,485] ident[485,488] colon[488,489] number[489,490]integer right-curly-bracket[490,491] whitespace[491,493] delim[493,494] ident[494,508] whitespace[508,509] left-curly-bracket[509,510] ident[510,521] colon[521,522] comment[522,526|524,524|522,524]/* whitespace[526,527] right-curly-bracket[527,528] whitespace[528,530] delim[530,531] ident[531,536] left-curly-bracket[536,537] ident[537,540] colon[540,541] whitespace[541,542] right-curly-bracket[542,543] whitespace[543,544] end=544
```

## parses: tree

```
Stylesheet[0,544]
  rules[0]: QualifiedRule[0,477] block[6,477]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[10,21] name="--number" name[10,18] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
    declarations[1]: Declaration[25,38] name="--unit" name[25,31] value[33,38]
      value: Dimension[33,38] name="vw" value=100 integer name[36,38] value[33,36]
    declarations[2]: Declaration[42,55] name="--color" name[42,49] value[51,55]
      value: Hash[51,55] value="06c" name[52,55]
    declarations[3]: Declaration[60,83] name="--function" name[60,70] value[72,83]
      value: Function[72,83] name="calc" name[72,76]
        value[0]: Number[77,78] value=1 integer value[77,78]
        value[1]: Whitespace[78,79] value=" "
        value[2]: Delim[79,80] value="+"
        value[3]: Whitespace[80,81] value=" "
        value[4]: Number[81,82] value=1 integer value[81,82]
    declarations[4]: Declaration[87,110] name="--variable" name[87,97] value[99,110]
      value: Function[99,110] name="var" name[99,102]
        value: Ident[103,109] value="--unit"
    declarations[5]: Declaration[115,147] name="--string" name[115,123] value[125,147]
      value: String[125,147] value="single quoted string" value[126,146]
    declarations[6]: Declaration[151,183] name="--string" name[151,159] value[161,183]
      value: String[161,183] value="double quoted string" value[162,182]
    declarations[7]: Declaration[188,213] name="--square-block" name[188,202] value[204,213]
      value: SimpleBlock[204,213] value="["
        value[0]: Number[205,206] value=1 integer value[205,206]
        value[1]: Comma[206,207] value=","
        value[2]: Whitespace[207,208] value=" "
        value[3]: Number[208,209] value=2 integer value[208,209]
        value[4]: Comma[209,210] value=","
        value[5]: Whitespace[210,211] value=" "
        value[6]: Number[211,212] value=3 integer value[211,212]
    declarations[8]: Declaration[217,241] name="--round-block" name[217,230] value[232,241]
      value: SimpleBlock[232,241] value="("
        value[0]: Number[233,234] value=1 integer value[233,234]
        value[1]: Comma[234,235] value=","
        value[2]: Whitespace[235,236] value=" "
        value[3]: Number[236,237] value=2 integer value[236,237]
        value[4]: Comma[237,238] value=","
        value[5]: Whitespace[238,239] value=" "
        value[6]: Number[239,240] value=3 integer value[239,240]
    declarations[9]: Declaration[246,256] name="--empty1" name[246,254]
    declarations[10]: Declaration[260,274] name="--empty2" name[260,268]
    declarations[11]: Declaration[278,298] name="--empty3" important name[278,286]
    declarations[12]: Declaration[302,326] name="--empty4" important name[302,310]
    declarations[13]: Declaration[330,344] name="--empty5" name[330,338]
    declarations[14]: Declaration[349,375] name="--bracket-block" name[349,364] value[366,375]
      value: SimpleBlock[366,375] value="{"
        value[0]: Number[367,368] value=1 integer value[367,368]
        value[1]: Comma[368,369] value=","
        value[2]: Whitespace[369,370] value=" "
        value[3]: Number[370,371] value=2 integer value[370,371]
        value[4]: Comma[371,372] value=","
        value[5]: Whitespace[372,373] value=" "
        value[6]: Number[373,374] value=3 integer value[373,374]
    declarations[15]: Declaration[379,420] name="--JSON" name[379,385] value[387,420]
      value: SimpleBlock[387,420] value="["
        value[0]: Number[388,389] value=1 integer value[388,389]
        value[1]: Comma[389,390] value=","
        value[2]: Whitespace[390,391] value=" "
        value[3]: String[391,394] value="2" value[392,393]
        value[4]: Comma[394,395] value=","
        value[5]: Whitespace[395,396] value=" "
        value[6]: SimpleBlock[396,414] value="{"
          value[0]: String[397,404] value="three" value[398,403]
          value[1]: Colon[404,405] value=":"
          value[2]: Whitespace[405,406] value=" "
          value[3]: SimpleBlock[406,413] value="{"
            value[0]: String[407,410] value="a" value[408,409]
            value[1]: Colon[410,411] value=":"
            value[2]: Number[411,412] value=1 integer value[411,412]
        value[7]: Comma[414,415] value=","
        value[8]: Whitespace[415,416] value=" "
        value[9]: SimpleBlock[416,419] value="["
          value: Number[417,418] value=4 integer value[417,418]
    declarations[16]: Declaration[424,474] name="--javascript" name[424,436] value[438,474]
      value[0]: Function[438,452] name="function" name[438,446]
        value: Ident[447,451] value="rule"
      value[1]: Whitespace[452,453] value=" "
      value[2]: SimpleBlock[453,474] value="{"
        value[0]: Whitespace[454,455] value=" "
        value[1]: Ident[455,462] value="console"
        value[2]: Delim[462,463] value="."
        value[3]: Function[463,472] name="log" name[463,466]
          value: Ident[467,471] value="rule"
        value[4]: Whitespace[472,473] value=" "
  rules[1]: QualifiedRule[479,491] block[484,491]
    prelude[0]: Colon[479,480] value=":"
    prelude[1]: Ident[480,484] value="root"
    declarations: Declaration[485,490] name="--a" name[485,488] value[489,490]
      value: Number[489,490] value=1 integer value[489,490]
  rules[2]: QualifiedRule[493,528] block[509,528]
    prelude[0]: Delim[493,494] value="."
    prelude[1]: Ident[494,508] value="semicolon-less"
    prelude[2]: Whitespace[508,509] value=" "
    declarations: Declaration[510,527] name="--empty-end" name[510,521]
  rules[3]: QualifiedRule[530,543] block[536,543]
    prelude[0]: Delim[530,531] value="."
    prelude[1]: Ident[531,536] value="empty"
    declarations: Declaration[537,542] name="--a" name[537,540]
```

## prints {"mode":"beautify"}: code

```
:root {
  --number: 1;
  --unit: 100vw;
  --color: #06c;

  --function: calc(1 + 1);
  --variable: var(--unit);

  --string: 'single quoted string';
  --string: "double quoted string";

  --square-block: [1, 2, 3];
  --round-block: (1, 2, 3);

  --empty1: ;
  --empty2: /**/;
  --empty3: !important;
  --empty4: /**/ !important;
  --empty5: /**/ ;

  --bracket-block: {1, 2, 3};
  --JSON: [1, "2", {"three": {"a":1}}, [4]];
  --javascript: function(rule) { console.log(rule) };
}

:root {
  --a: 1;
}

.semicolon-less {
  --empty-end: /**/ ;
}

.empty {
  --a: ;
}

```

## prints {"mode":"minify"}: code

```
:root{--number:1;--unit:100vw;--color:#06c;--function:calc(1 + 1);--variable:var(--unit);--string:"double quoted string";--square-block:[1,2,3];--round-block:(1,2,3);--empty1:;--empty2:;--empty3:!important;--empty4:!important;--empty5:;--bracket-block:{1,2,3};--JSON:[1,"2",{"three":{"a":1}},[4]];--javascript:function(rule){console.log(rule)}}:root{--a:1}.semicolon-less{--empty-end:}.empty{--a:}
```

## prints {"mode":"copy"}: code

```
:root {
  --number: 1;
  --unit: 100vw;
  --color: #06c;

  --function: calc(1 + 1);
  --variable: var(--unit);

  --string: 'single quoted string';
  --string: "double quoted string";

  --square-block: [1, 2, 3];
  --round-block: (1, 2, 3);

  --empty1: ;
  --empty2: /**/;
  --empty3: !important;
  --empty4:/**/ !important;
  --empty5:/**/ ;

  --bracket-block: {1, 2, 3};
  --JSON: [1, "2", {"three": {"a":1}}, [4]];
  --javascript: function(rule) { console.log(rule) };
}

:root{--a:1}

.semicolon-less {--empty-end:/**/ }

.empty{--a: }

```
