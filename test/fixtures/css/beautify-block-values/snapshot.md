## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] ident[10,16] colon[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,22] comment[22,34|24,32|22,24]/* whitespace[34,35] ident[35,40] comment[40,50|42,48|40,42]/* colon[50,51] whitespace[51,52] comment[52,63|54,61|52,54]/* hash[63,67|64,67]# comment[67,77|69,75|67,69]/* semicolon[77,78] whitespace[78,81] comment[81,94|83,92|81,83]/* whitespace[94,95] ident[95,104] colon[104,105] dimension[105,109|105,107|107,109]integer semicolon[109,110] whitespace[110,113] right-curly-bracket[113,114] semicolon[114,115] whitespace[115,118] ident[118,126] colon[126,127] whitespace[127,128] left-curly-bracket[128,129] ident[129,134] colon[134,135] function[135,139|135,138] whitespace[139,140] ident[140,147] whitespace[147,148] comma[148,149] whitespace[149,150] ident[150,153] whitespace[153,154] right-parenthesis[154,155] semicolon[155,156] whitespace[156,157] ident[157,164] colon[164,165] left-curly-bracket[165,166] ident[166,173] colon[173,174] ident[174,179] semicolon[179,180] right-curly-bracket[180,181] semicolon[181,182] right-curly-bracket[182,183] semicolon[183,184] whitespace[184,187] ident[187,193] colon[193,194] whitespace[194,195] left-curly-bracket[195,196] ident[196,203] colon[203,204] string[204,214|205,213] semicolon[214,215] right-curly-bracket[215,216] semicolon[216,217] whitespace[217,220] ident[220,226] colon[226,227] whitespace[227,228] left-square-bracket[228,229] number[229,230]integer comma[230,231] whitespace[231,232] string[232,235|233,234] comma[235,236] whitespace[236,237] left-curly-bracket[237,238] string[238,245|239,244] colon[245,246] whitespace[246,247] left-curly-bracket[247,248] string[248,251|249,250] colon[251,252] number[252,253]integer right-curly-bracket[253,254] right-curly-bracket[254,255] comma[255,256] whitespace[256,257] left-square-bracket[257,258] number[258,259]integer right-square-bracket[259,260] right-square-bracket[260,261] semicolon[261,262] whitespace[262,265] ident[265,271] colon[271,272] whitespace[272,273] dimension[273,277|273,274|274,277]integer whitespace[277,280] delim[280,281] whitespace[281,284] number[284,285]integer semicolon[285,286] whitespace[286,289] ident[289,299] colon[299,300] whitespace[300,301] function[301,310|301,309] dimension[310,313|310,311|311,313]integer right-parenthesis[313,314] whitespace[314,317] delim[317,318] number[318,319]integer semicolon[319,320] whitespace[320,321] right-curly-bracket[321,322] whitespace[322,323] ident[323,324] whitespace[324,325] left-curly-bracket[325,326] whitespace[326,327] ident[327,331] colon[331,332] dimension[332,336|332,333|333,336]integer whitespace[336,339] delim[339,340] whitespace[340,343] number[343,344]integer semicolon[344,345] whitespace[345,346] ident[346,350] colon[350,351] dimension[351,355|351,352|352,355]integer delim[355,356] whitespace[356,359] number[359,360]integer semicolon[360,361] whitespace[361,362] ident[362,366] colon[366,367] function[367,372|367,371] function[372,376|372,375] ident[376,382] right-parenthesis[382,383] delim[383,384] number[384,385]integer right-parenthesis[385,386] delim[386,387] number[387,388]integer semicolon[388,389] whitespace[389,390] ident[390,394] colon[394,395] function[395,404|395,403] dimension[404,407|404,405|405,407]integer right-parenthesis[407,408] whitespace[408,411] delim[411,412] number[412,413]integer semicolon[413,414] whitespace[414,415] ident[415,423] colon[423,424] whitespace[424,425] left-curly-bracket[425,426] ident[426,431] comment[431,441|433,439|431,433]/* colon[441,442] comment[442,453|444,451|442,444]/* ident[453,456] comment[456,467|458,465|456,458]/* semicolon[467,468] comment[468,479|470,477|468,470]/* right-curly-bracket[479,480] semicolon[480,481] whitespace[481,482] ident[482,493] colon[493,494] whitespace[494,495] left-curly-bracket[495,496] ident[496,503] colon[503,504] string[504,510|505,509] semicolon[510,511] whitespace[511,512] comment[512,531|514,529|512,514]/* whitespace[531,532] ident[532,537] colon[537,538] dimension[538,541|538,539|539,541]integer semicolon[541,542] right-curly-bracket[542,543] semicolon[543,544] whitespace[544,545] ident[545,553] colon[553,554] left-curly-bracket[554,555] ident[555,560] whitespace[560,561] comment[561,572|563,570|561,563]/* whitespace[572,573] comment[573,583|575,581|573,575]/* whitespace[583,584] comment[584,595|586,593|584,586]/* whitespace[595,596] colon[596,597] comment[597,612|599,610|597,599]/* ident[612,615] semicolon[615,616] right-curly-bracket[616,617] semicolon[617,618] right-curly-bracket[618,619] whitespace[619,620] end=620
```

## parses: tree

```
Stylesheet[0,620]
  rules[0]: QualifiedRule[0,322] block[6,322]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[10,114] name="--prop" name[10,16] value[18,114]
      value: SimpleBlock[18,114] value="{"
        value[0]: Whitespace[19,22] value="\n  "
        value[1]: Whitespace[34,35] value="\n"
        value[2]: Ident[35,40] value="color"
        value[3]: Colon[50,51] value=":"
        value[4]: Whitespace[51,52] value=" "
        value[5]: Hash[63,67] value="fff" id name[64,67]
        value[6]: Semicolon[77,78] value=";"
        value[7]: Whitespace[78,81] value="\n  "
        value[8]: Whitespace[94,95] value="\n"
        value[9]: Ident[95,104] value="font-size"
        value[10]: Colon[104,105] value=":"
        value[11]: Dimension[105,109] name="px" value=12 integer name[107,109] value[105,107]
        value[12]: Semicolon[109,110] value=";"
        value[13]: Whitespace[110,113] value="\n  "
    declarations[1]: Declaration[118,183] name="--nested" name[118,126] value[128,183]
      value: SimpleBlock[128,183] value="{"
        value[0]: Ident[129,134] value="color"
        value[1]: Colon[134,135] value=":"
        value[2]: Function[135,155] name="var" name[135,138]
          value[0]: Whitespace[139,140] value=" "
          value[1]: Ident[140,147] value="--color"
          value[2]: Whitespace[147,148] value=" "
          value[3]: Comma[148,149] value=","
          value[4]: Whitespace[149,150] value=" "
          value[5]: Ident[150,153] value="RED"
          value[6]: Whitespace[153,154] value=" "
        value[3]: Semicolon[155,156] value=";"
        value[4]: Whitespace[156,157] value=" "
        value[5]: Ident[157,164] value="--inner"
        value[6]: Colon[164,165] value=":"
        value[7]: SimpleBlock[165,181] value="{"
          value[0]: Ident[166,173] value="display"
          value[1]: Colon[173,174] value=":"
          value[2]: Ident[174,179] value="block"
          value[3]: Semicolon[179,180] value=";"
        value[8]: Semicolon[181,182] value=";"
    declarations[2]: Declaration[187,216] name="--text" name[187,193] value[195,216]
      value: SimpleBlock[195,216] value="{"
        value[0]: Ident[196,203] value="content"
        value[1]: Colon[203,204] value=":"
        value[2]: String[204,214] value="a:b,c;{}" value[205,213]
        value[3]: Semicolon[214,215] value=";"
    declarations[3]: Declaration[220,261] name="--list" name[220,226] value[228,261]
      value: SimpleBlock[228,261] value="["
        value[0]: Number[229,230] value=1 integer value[229,230]
        value[1]: Comma[230,231] value=","
        value[2]: Whitespace[231,232] value=" "
        value[3]: String[232,235] value="2" value[233,234]
        value[4]: Comma[235,236] value=","
        value[5]: Whitespace[236,237] value=" "
        value[6]: SimpleBlock[237,255] value="{"
          value[0]: String[238,245] value="three" value[239,244]
          value[1]: Colon[245,246] value=":"
          value[2]: Whitespace[246,247] value=" "
          value[3]: SimpleBlock[247,254] value="{"
            value[0]: String[248,251] value="a" value[249,250]
            value[1]: Colon[251,252] value=":"
            value[2]: Number[252,253] value=1 integer value[252,253]
        value[7]: Comma[255,256] value=","
        value[8]: Whitespace[256,257] value=" "
        value[9]: SimpleBlock[257,260] value="["
          value: Number[258,259] value=4 integer value[258,259]
    declarations[4]: Declaration[265,285] name="--font" name[265,271] value[273,285]
      value[0]: Dimension[273,277] name="rem" value=1 integer name[274,277] value[273,274]
      value[1]: Whitespace[277,280] value="   "
      value[2]: Delim[280,281] value="/"
      value[3]: Whitespace[281,284] value="   "
      value[4]: Number[284,285] value=1 integer value[284,285]
    declarations[5]: Declaration[289,319] name="--function" name[289,299] value[301,319]
      value[0]: Function[301,314] name="--custom" name[301,309]
        value: Dimension[310,313] name="px" value=1 integer name[311,313] value[310,311]
      value[1]: Whitespace[314,317] value="   "
      value[2]: Delim[317,318] value="/"
      value[3]: Number[318,319] value=2 integer value[318,319]
  rules[1]: QualifiedRule[323,619] block[325,619]
    prelude[0]: Ident[323,324] value="a"
    prelude[1]: Whitespace[324,325] value=" "
    declarations[0]: Declaration[327,344] name="font" name[327,331] value[332,344]
      value[0]: Dimension[332,336] name="rem" value=1 integer name[333,336] value[332,333]
      value[1]: Whitespace[336,339] value="   "
      value[2]: Delim[339,340] value="/"
      value[3]: Whitespace[340,343] value="   "
      value[4]: Number[343,344] value=1 integer value[343,344]
    declarations[1]: Declaration[346,360] name="font" name[346,350] value[351,360]
      value[0]: Dimension[351,355] name="rem" value=1 integer name[352,355] value[351,352]
      value[1]: Delim[355,356] value="/"
      value[2]: Whitespace[356,359] value="   "
      value[3]: Number[359,360] value=1 integer value[359,360]
    declarations[2]: Declaration[362,388] name="font" name[362,366] value[367,388]
      value[0]: Function[367,386] name="calc" name[367,371]
        value[0]: Function[372,383] name="var" name[372,375]
          value: Ident[376,382] value="--size"
        value[1]: Delim[383,384] value="/"
        value[2]: Number[384,385] value=2 integer value[384,385]
      value[1]: Delim[386,387] value="/"
      value[2]: Number[387,388] value=2 integer value[387,388]
    declarations[3]: Declaration[390,413] name="font" name[390,394] value[395,413]
      value[0]: Function[395,408] name="--custom" name[395,403]
        value: Dimension[404,407] name="px" value=1 integer name[405,407] value[404,405]
      value[1]: Whitespace[408,411] value="   "
      value[2]: Delim[411,412] value="/"
      value[3]: Number[412,413] value=2 integer value[412,413]
    declarations[4]: Declaration[415,480] name="--policy" name[415,423] value[425,480]
      value: SimpleBlock[425,480] value="{"
        value[0]: Ident[426,431] value="color"
        value[1]: Colon[441,442] value=":"
        value[2]: Ident[453,456] value="red"
        value[3]: Semicolon[467,468] value=";"
    declarations[5]: Declaration[482,543] name="--continued" name[482,493] value[495,543]
      value: SimpleBlock[495,543] value="{"
        value[0]: Ident[496,503] value="content"
        value[1]: Colon[503,504] value=":"
        value[2]: String[504,510] value="ab" value[505,509]
        value[3]: Semicolon[510,511] value=";"
        value[4]: Whitespace[511,512] value=" "
        value[5]: Whitespace[531,532] value=" "
        value[6]: Ident[532,537] value="width"
        value[7]: Colon[537,538] value=":"
        value[8]: Dimension[538,541] name="px" value=1 integer name[539,541] value[538,539]
        value[9]: Semicolon[541,542] value=";"
    declarations[6]: Declaration[545,617] name="--policy" name[545,553] value[554,617]
      value: SimpleBlock[554,617] value="{"
        value[0]: Ident[555,560] value="color"
        value[1]: Whitespace[560,561] value=" "
        value[2]: Whitespace[572,573] value=" "
        value[3]: Whitespace[583,584] value=" "
        value[4]: Whitespace[595,596] value=" "
        value[5]: Colon[596,597] value=":"
        value[6]: Ident[612,615] value="red"
        value[7]: Semicolon[615,616] value=";"
```

## prints {"mode":"beautify"}: code

```
:root {
  --prop: {
    /* before */
    color/* name */: /* value */ #fff /* tail */;
    /* between */
    font-size: 12px;
  };
  --nested: {
    color: var(--color, RED);
    --inner: {
      display: block;
    };
  };
  --text: {
    content: "a:b,c;{}";
  };
  --list: [1, "2", {"three": {"a":1}}, [4]];
  --font: 1rem / 1;
  --function: --custom(1px) / 2;
}
a {
  font: 1rem / 1;
  font: 1rem/1;
  font: calc(var(--size)/2)/2;
  font: --custom(1px) / 2;
  --policy: {
    color/* DROP */: /* DROP2 */ red /* DROP3 */; /* DROP4 */
  };
  --continued: {
    content: "a\
b"; /* body
   exact */
    width: 1px;
  };
  --policy: {
    color /* KEEP1 */ /* DROP */ /* KEEP2 */ : /* DROPVALUE */ red;
  };
}

```

## prints {"mode":"minify"}: code

```
:root{--prop:{color: #fff; font-size:12px;};--nested:{color:var(--color,RED); --inner:{display:block;};};--text:{content:"a:b,c;{}";};--list:[1,"2",{"three":{"a":1}},[4]];--font:1rem / 1;--function:--custom(1px) /2}a{--continued:{content:"a\
b"; width:1px;};--policy:{color :red;};font:1rem/1;font:calc(var(--size)/2)/2;font:--custom(1px)/2}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
:root {
    --prop: {
        /* before */
        color/* name */: /* value */
        #fff /* tail */;
        /* between */
        font-size: 12px;
    };
    --nested: {
        color: var(--color, RED);
        --inner: {
            display: block;
        };
    };
    --text: {
        content: "a:b,c;{}";
    };
    --list: [1, "2", {"three": {"a":1}}, [4]];
    --font: 1rem / 1;
    --function: --custom(1px) / 2;
}
a {
    font: 1rem / 1;
    font: 1rem/1;
    font: calc(var(--size)/2)/2;
    font: --custom(1px) / 2;
    --policy: {
        color/* DROP */: /* DROP2 */
        red /* DROP3 */; /* DROP4 */
    };
    --continued: {
        content: "a\
b"; /* body
   exact */
        width: 1px;
    };
    --policy: {
        color /* KEEP1 */ /* DROP */ /* KEEP2 */ : /* DROPVALUE */
        red;
    };
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
:root{--prop:{color: #fff; font-size:12px;};--nested:{color:var(--color,RED); --inner:{display:block;};};--text:{content:"a:b,c;{}";};--list:[1,"2",{"three":{"a":1}},[4]];--font:1rem / 1;--function:--custom(1px) /2}a{--continued:{content:"a\
b"; width:1px;};--policy:{color :red;};font:1rem/1;font:calc(var(--size)/2)/2;font:--custom(1px)/2}
```

## prints {"mode":"copy"}: code

```
:root {
  --prop: {
  /* before */
color/* name */: /* value */#fff/* tail */;
  /* between */
font-size:12px;
  };
  --nested: {color:var( --color , RED ); --inner:{display:block;};};
  --text: {content:"a:b,c;{}";};
  --list: [1, "2", {"three": {"a":1}}, [4]];
  --font: 1rem   /   1;
  --function: --custom(1px)   /2;
}
a { font:1rem   /   1; font:1rem/   1; font:calc(var(--size)/2)/2; font:--custom(1px)   /2; --policy: {color/* DROP */:/* DROP2 */red/* DROP3 */;/* DROP4 */}; --continued: {content:"a\
b"; /* body
   exact */ width:1px;}; --policy:{color /* KEEP1 */ /* DROP */ /* KEEP2 */ :/* DROPVALUE */red;};}

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
:root {
  --prop: {
    /* before */
    color/* name */: /* value */
    #fff /* tail */;
    /* between */
    font-size: 12px;
  };
  --nested: {
    color: var(--color, RED);
    --inner: {
      display: block;
    };
  };
  --text: {
    content: "a:b,c;{}";
  };
  --list: [1, "2", {"three": {"a":1}}, [4]];
  --font: 1rem / 1;
  --function: --custom(1px) / 2;
}
a {
  font: 1rem / 1;
  font: 1rem/1;
  font: calc(var(--size)/2)/2;
  font: --custom(1px) / 2;
  --policy: {
    color/* DROP */: /* DROP2 */
    red /* DROP3 */; /* DROP4 */
  };
  --continued: {
    content: "a\
b"; /* body
   exact */
    width: 1px;
  };
  --policy: {
    color /* KEEP1 */ /* DROP */ /* KEEP2 */ : /* DROPVALUE */
    red;
  };
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
:root {
  --prop: {
    color: #fff;
    font-size: 12px;
  };
  --nested: {
    color: var(--color, RED);
    --inner: {
      display: block;
    };
  };
  --text: {
    content: "a:b,c;{}";
  };
  --list: [1, "2", {"three": {"a":1}}, [4]];
  --font: 1rem / 1;
  --function: --custom(1px) / 2;
}
a {
  font: 1rem / 1;
  font: 1rem/1;
  font: calc(var(--size)/2)/2;
  font: --custom(1px) / 2;
  --policy: {
    color: red;
  };
  --continued: {
    content: "a\
b";
    width: 1px;
  };
  --policy: {
    color : red;
  };
}

```
