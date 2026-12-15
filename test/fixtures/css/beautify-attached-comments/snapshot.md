## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* whitespace[13,14] delim[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] comment[19,31|21,29|19,21]/* whitespace[31,32] ident[32,37] colon[37,38] ident[38,41] semicolon[41,42] whitespace[42,43] comment[43,54|45,52|43,45]/* whitespace[54,56] comment[56,66|58,64|56,58]/* whitespace[66,67] ident[67,77] colon[77,78] ident[78,83] semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,87] comment[87,100|89,98|87,89]/* whitespace[100,101] delim[101,102] ident[102,103] whitespace[103,104] comment[104,118|106,116|104,106]/* comma[118,119] delim[119,120] ident[120,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,129] colon[129,130] function[130,134|130,133] number[134,135]integer comma[135,136] comment[136,149|138,147|136,138]/* number[149,150]integer comma[150,151] number[151,152]integer right-parenthesis[152,153] semicolon[153,154] whitespace[154,155] right-curly-bracket[155,156] whitespace[156,157] delim[157,158] ident[158,163] whitespace[163,164] left-curly-bracket[164,165] whitespace[165,166] comment[166,176|168,174|166,168]/* whitespace[176,177] right-curly-bracket[177,178] whitespace[178,179] delim[179,180] ident[180,190] whitespace[190,191] left-curly-bracket[191,192] whitespace[192,193] ident[193,198] colon[198,199] comment[199,212|201,210|199,201]/* ident[212,215] comment[215,229|217,227|215,217]/* semicolon[229,230] whitespace[230,231] ident[231,238] colon[238,239] comment[239,259|241,257|239,241]/* ident[259,262] comment[262,283|264,281|262,264]/* semicolon[283,284] whitespace[284,285] ident[285,292] colon[292,293] comment[293,310|295,308|293,295]/* semicolon[310,311] whitespace[311,312] right-curly-bracket[312,313] whitespace[313,314] delim[314,315] ident[315,320] whitespace[320,321] left-curly-bracket[321,322] whitespace[322,323] ident[323,328] comment[328,346|330,344|328,330]/* colon[346,347] ident[347,350] semicolon[350,351] whitespace[351,352] ident[352,359] comment[359,369|361,367|359,361]/* colon[369,370] ident[370,374] semicolon[374,375] whitespace[375,376] right-curly-bracket[376,377] whitespace[377,378] delim[378,379] ident[379,388] whitespace[388,389] left-curly-bracket[389,390] whitespace[390,391] ident[391,396] colon[396,397] ident[397,400] comment[400,422|402,420|400,402]/* delim[422,423] comment[423,445|425,443|423,425]/* ident[445,454] semicolon[454,455] whitespace[455,456] right-curly-bracket[456,457] whitespace[457,458] delim[458,459] ident[459,475] whitespace[475,476] left-curly-bracket[476,477] whitespace[477,478] ident[478,485] colon[485,486] ident[486,489] comment[489,511|491,509|489,491]/* delim[511,512] ident[512,521] semicolon[521,522] whitespace[522,523] ident[523,530] colon[530,531] comment[531,552|533,550|531,533]/* delim[552,553] ident[553,562] semicolon[562,563] whitespace[563,564] right-curly-bracket[564,565] whitespace[565,566] delim[566,567] ident[567,571] whitespace[571,572] left-curly-bracket[572,573] whitespace[573,574] ident[574,579] colon[579,580] dimension[580,583|580,581|581,583]integer whitespace[583,584] comment[584,606|586,604|584,586]/* whitespace[606,607] right-curly-bracket[607,608] whitespace[608,609] comment[609,620|611,618|609,611]/* whitespace[620,621] comment[621,633|623,631|621,623]/* whitespace[633,634] comment[634,667|636,665|634,636]/* whitespace[667,668] delim[668,669] ident[669,675] whitespace[675,676] left-curly-bracket[676,677] whitespace[677,678] ident[678,685] colon[685,686] ident[686,687] comment[687,698|689,696|687,689]/* ident[698,699] semicolon[699,700] whitespace[700,701] ident[701,706] colon[706,707] function[707,711|707,710] ident[711,718] comma[718,719] comment[719,733|721,731|719,721]/* dimension[733,736|733,734|734,736]integer right-parenthesis[736,737] semicolon[737,738] whitespace[738,739] right-curly-bracket[739,740] whitespace[740,741] comment[741,755|743,753|741,743]/* whitespace[755,756] comment[756,770|758,768|756,758]/* whitespace[770,771] comment[771,780|773,778|771,773]/* whitespace[780,781] end=781
```

## parses: tree

```
Stylesheet[13,781]
  rules[0]: QualifiedRule[14,86] block[17,86]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="a"
    prelude[2]: Whitespace[16,17] value=" "
    declarations[0]: Declaration[32,41] name="color" name[32,37] value[38,41]
      value: Ident[38,41] value="red"
    declarations[1]: Declaration[67,83] name="background" name[67,77] value[78,83]
      value: Ident[78,83] value="white"
  rules[1]: QualifiedRule[101,156] block[122,156]
    prelude[0]: Delim[101,102] value="."
    prelude[1]: Ident[102,103] value="b"
    prelude[2]: Whitespace[103,104] value=" "
    prelude[3]: Comma[118,119] value=","
    prelude[4]: Delim[119,120] value="."
    prelude[5]: Ident[120,121] value="c"
    prelude[6]: Whitespace[121,122] value=" "
    declarations: Declaration[124,153] name="color" name[124,129] value[130,153]
      value: Function[130,153] name="rgb" name[130,133]
        value[0]: Number[134,135] value=0 integer value[134,135]
        value[1]: Comma[135,136] value=","
        value[2]: Number[149,150] value=0 integer value[149,150]
        value[3]: Comma[150,151] value=","
        value[4]: Number[151,152] value=0 integer value[151,152]
  rules[2]: QualifiedRule[157,178] block[164,178]
    prelude[0]: Delim[157,158] value="."
    prelude[1]: Ident[158,163] value="empty"
    prelude[2]: Whitespace[163,164] value=" "
  rules[3]: QualifiedRule[179,313] block[191,313]
    prelude[0]: Delim[179,180] value="."
    prelude[1]: Ident[180,190] value="boundaries"
    prelude[2]: Whitespace[190,191] value=" "
    declarations[0]: Declaration[193,229] name="color" name[193,198] value[212,215]
      value: Ident[212,215] value="red"
    declarations[1]: Declaration[231,283] name="--value" name[231,238] value[259,262]
      value: Ident[259,262] value="red"
    declarations[2]: Declaration[285,310] name="--empty" name[285,292]
  rules[4]: QualifiedRule[314,377] block[321,377]
    prelude[0]: Delim[314,315] value="."
    prelude[1]: Ident[315,320] value="names"
    prelude[2]: Whitespace[320,321] value=" "
    declarations[0]: Declaration[323,350] name="color" name[323,328] value[347,350]
      value: Ident[347,350] value="red"
    declarations[1]: Declaration[352,374] name="--value" name[352,359] value[370,374]
      value: Ident[370,374] value="blue"
  rules[5]: QualifiedRule[378,457] block[389,457]
    prelude[0]: Delim[378,379] value="."
    prelude[1]: Ident[379,388] value="important"
    prelude[2]: Whitespace[388,389] value=" "
    declarations: Declaration[391,454] name="color" important name[391,396] value[397,400]
      value: Ident[397,400] value="red"
  rules[6]: QualifiedRule[458,565] block[476,565]
    prelude[0]: Delim[458,459] value="."
    prelude[1]: Ident[459,475] value="custom-important"
    prelude[2]: Whitespace[475,476] value=" "
    declarations[0]: Declaration[478,521] name="--value" important name[478,485] value[486,489]
      value: Ident[486,489] value="red"
    declarations[1]: Declaration[523,562] name="--empty" important name[523,530]
  rules[7]: QualifiedRule[566,608] block[572,608]
    prelude[0]: Delim[566,567] value="."
    prelude[1]: Ident[567,571] value="last"
    prelude[2]: Whitespace[571,572] value=" "
    declarations: Declaration[574,607] name="width" name[574,579] value[580,583]
      value: Dimension[580,583] name="px" value=1 integer name[581,583] value[580,581]
  rules[8]: QualifiedRule[668,740] block[676,740]
    prelude[0]: Delim[668,669] value="."
    prelude[1]: Ident[669,675] value="opaque"
    prelude[2]: Whitespace[675,676] value=" "
    declarations[0]: Declaration[678,699] name="--value" name[678,685] value[686,699]
      value[0]: Ident[686,687] value="a"
      value[1]: Ident[698,699] value="b"
    declarations[1]: Declaration[701,737] name="width" name[701,706] value[707,737]
      value: Function[707,737] name="var" name[707,710]
        value[0]: Ident[711,718] value="--value"
        value[1]: Comma[718,719] value=","
        value[2]: Dimension[733,736] name="px" value=1 integer name[734,736] value[733,734]
```

## prints {"mode":"beautify"}: code

```
/* heading */
.a {
  /* before */
  color: red; /* after */

  /* next */
  background: white;
}
/* between */
.b /* selector */,.c {
  color: rgb(0, /* channel */ 0, 0);
}
.empty {
  /* only */
}
.boundaries {
  color:/* leading */ red /* trailing */;
  --value: /* custom leading */red/* custom trailing */;
  --empty: /* empty value */;
}
.names {
  color/* : in comment */: red;
  --value/* name */: blue;
}
.important {
  color: red /* before important */ !/* inside important */important;
}
.custom-important {
  --value: red/* custom important */ !important;
  --empty: /* empty important */ !important;
}
.last {
  width: 1px /* last declaration */;
}
/* first */ /* second */
/* multiline
 * documentation
 */
.opaque {
  --value: a/* token */b;
  width: var(--value, /* fallback */ 1px);
}
/*! license */ /* adjacent */
/* end */

```

## prints {"mode":"minify"}: code

```
.a{color:red;background:#fff}.b,.c{color:#000}.boundaries{color:red;--value:red;--empty:}.names{color:red;--value:blue}.important{color:red!important}.custom-important{--value:red!important;--empty:!important}.last{width:1px}.opaque{--value:a b;width:var(--value,1px)}/*! license */
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
/* heading */
.a {
    /* before */
    color: red; /* after */

    /* next */
    background: white;
}
/* between */
.b /* selector */,.c {
    color: rgb(0, /* channel */ 0, 0);
}
.empty {
    /* only */
}
.boundaries {
    color:/* leading */ red
        /* trailing */;
    --value: /* custom leading */red/* custom trailing */;
    --empty: /* empty value */;
}
.names {
    color/* : in comment */: red;
    --value/* name */: blue;
}
.important {
    color: red
        /* before important */ !/* inside important */important;
}
.custom-important {
    --value: red/* custom important */ !important;
    --empty: /* empty important */ !important;
}
.last {
    width: 1px /* last declaration */;
}
/* first */ /* second */
/* multiline
 * documentation
 */
.opaque {
    --value: a/* token */b;
    width: var(
        --value,
        /* fallback */ 1px
    );
}
/*! license */ /* adjacent */
/* end */

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.a {
  color: red;
  background: white;
}
.b,
.c {
  color: rgb(0, 0, 0);
}
.empty {
}
.boundaries {
  color: red;
  --value: red;
  --empty: ;
}
.names {
  color: red;
  --value: blue;
}
.important {
  color: red !important;
}
.custom-important {
  --value: red !important;
  --empty:  !important;
}
.last {
  width: 1px;
}
.opaque {
  --value: a/* token */b;
  width: var(--value, 1px);
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.a{color:red;background:#fff}.b,.c{color:#000}.boundaries{color:red;--value:red;--empty:}.names{color:red;--value:blue}.important{color:red!important}.custom-important{--value:red!important;--empty:!important}.last{width:1px}.opaque{--value:a b;width:var(--value,1px)}/*! license */
```

## prints {"mode":"copy"}: code

```
/* heading */
.a { /* before */ color:red; /* after */

/* next */ background:white;
}
/* between */
.b /* selector */,.c { color:rgb(0,/* channel */0,0); }
.empty { /* only */ }
.boundaries { color:/* leading */red/* trailing */; --value:/* custom leading */red/* custom trailing */; --empty:/* empty value */; }
.names { color/* : in comment */:red; --value/* name */:blue; }
.important { color:red/* before important */!/* inside important */important; }
.custom-important { --value:red/* custom important */!important; --empty:/* empty important */!important; }
.last { width:1px
/* last declaration */ }
/* first */ /* second */
/* multiline
 * documentation
 */
.opaque { --value:a/* token */b; width:var(--value,/* fallback */1px); }
/*! license */ /* adjacent */
/* end */

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
/* heading */
.a {
  /* before */
  color: red; /* after */

  /* next */
  background: white;
}
/* between */
.b /* selector */,.c {
  color: rgb(0, /* channel */ 0, 0);
}
.empty {
  /* only */
}
.boundaries {
  color:/* leading */ red
    /* trailing */;
  --value: /* custom leading */red/* custom trailing */;
  --empty: /* empty value */;
}
.names {
  color/* : in comment */: red;
  --value/* name */: blue;
}
.important {
  color: red
    /* before important */ !/* inside important */important;
}
.custom-important {
  --value: red/* custom important */ !important;
  --empty: /* empty important */ !important;
}
.last {
  width: 1px /* last declaration */;
}
/* first */ /* second */
/* multiline
 * documentation
 */
.opaque {
  --value: a/* token */b;
  width: var(
    --value,
    /* fallback */ 1px
  );
}
/*! license */ /* adjacent */
/* end */

```
