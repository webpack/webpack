## tokenizes: tokens

```
whitespace[0,2] at-keyword[2,15|3,15] whitespace[15,16] ident[16,32] whitespace[32,33] left-parenthesis[33,34] ident[34,43] colon[43,44] dimension[44,48|44,46|46,48]integer right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] at-keyword[51,57|52,57] whitespace[57,58] left-parenthesis[58,59] whitespace[59,65] ident[65,81] whitespace[81,85] right-parenthesis[85,86] whitespace[86,87] left-curly-bracket[87,88] whitespace[88,89] delim[89,90] ident[90,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] ident[97,102] colon[102,103] ident[103,107] semicolon[107,108] whitespace[108,109] right-curly-bracket[109,110] whitespace[110,111] right-curly-bracket[111,112] whitespace[112,113] at-keyword[113,129|114,129] whitespace[129,130] colon[130,131] ident[131,140] whitespace[140,141] ident[141,143] comma[143,144] ident[144,146] comma[146,147] ident[147,149] semicolon[149,150] whitespace[150,151] at-keyword[151,167|152,167] whitespace[167,168] colon[168,169] ident[169,200] whitespace[200,201] delim[201,202] ident[202,226] comma[226,227] delim[227,228] ident[228,253] comma[253,254] delim[254,255] ident[255,279] semicolon[279,280] whitespace[280,281] at-keyword[281,290|282,290] whitespace[290,291] function[291,300|291,299] colon[300,301] function[301,304|301,303] delim[304,305] ident[305,329] comma[329,330] delim[330,331] ident[331,356] comma[356,357] delim[357,358] ident[358,382] right-parenthesis[382,383] right-parenthesis[383,384] whitespace[384,385] left-curly-bracket[385,386] whitespace[386,387] delim[387,388] ident[388,392] whitespace[392,393] left-curly-bracket[393,394] whitespace[394,395] ident[395,400] colon[400,401] ident[401,404] semicolon[404,405] whitespace[405,406] right-curly-bracket[406,407] whitespace[407,408] right-curly-bracket[408,409] whitespace[409,410] at-keyword[410,416|411,416] whitespace[416,417] left-parenthesis[417,418] ident[418,430] whitespace[430,433] colon[433,434] whitespace[434,436] ident[436,437] right-parenthesis[437,438] comma[438,439] ident[439,445] whitespace[445,446] ident[446,449] whitespace[449,450] left-parenthesis[450,451] ident[451,456] colon[456,457] dimension[457,461|457,459|459,461]integer right-parenthesis[461,462] whitespace[462,463] left-curly-bracket[463,464] right-curly-bracket[464,465] whitespace[465,466] at-keyword[466,474|467,474] comment[474,486|476,484|474,476]/* whitespace[486,487] left-curly-bracket[487,488] right-curly-bracket[488,489] whitespace[489,490] at-keyword[490,496|491,496] whitespace[496,497] left-parenthesis[497,498] ident[498,503] whitespace[503,504] comment[504,517|506,515|504,506]/* right-parenthesis[517,518] whitespace[518,519] ident[519,522] whitespace[522,523] left-parenthesis[523,524] comment[524,537|526,535|524,526]/* ident[537,553] whitespace[553,554] comment[554,568|556,566|554,556]/* right-parenthesis[568,569] whitespace[569,570] left-curly-bracket[570,571] right-curly-bracket[571,572] whitespace[572,573] at-keyword[573,579|574,579] whitespace[579,580] left-parenthesis[580,581] ident[581,590] whitespace[590,592] colon[592,593] dimension[593,597|593,595|595,597]integer right-parenthesis[597,598] whitespace[598,599] ident[599,602] whitespace[602,603] left-parenthesis[603,604] whitespace[604,605] ident[605,614] whitespace[614,615] colon[615,616] dimension[616,621|616,619|619,621]integer right-parenthesis[621,622] whitespace[622,623] left-curly-bracket[623,624] right-curly-bracket[624,625] whitespace[625,626] end=626
```

## parses: tree

```
Stylesheet[0,626]
  rules[0]: AtRule[2,49] name="custom-media" name[3,15]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,32] value="--small-viewport"
    prelude[2]: Whitespace[32,33] value=" "
    prelude[3]: SimpleBlock[33,49] value="("
      value[0]: Ident[34,43] value="max-width"
      value[1]: Colon[43,44] value=":"
      value[2]: Dimension[44,48] name="em" value=30 integer name[46,48] value[44,46]
  rules[1]: AtRule[51,112] name="media" name[52,57] block[87,112]
    prelude[0]: Whitespace[57,58] value=" "
    prelude[1]: SimpleBlock[58,86] value="("
      value[0]: Whitespace[59,65] value="      "
      value[1]: Ident[65,81] value="--small-viewport"
      value[2]: Whitespace[81,85] value="    "
    prelude[2]: Whitespace[86,87] value=" "
    rules: QualifiedRule[89,110] block[95,110]
      prelude[0]: Delim[89,90] value="."
      prelude[1]: Ident[90,94] value="rule"
      prelude[2]: Whitespace[94,95] value=" "
      declarations: Declaration[97,107] name="color" name[97,102] value[103,107]
        value: Ident[103,107] value="blue"
  rules[2]: AtRule[113,149] name="custom-selector" name[114,129]
    prelude[0]: Whitespace[129,130] value=" "
    prelude[1]: Colon[130,131] value=":"
    prelude[2]: Ident[131,140] value="--heading"
    prelude[3]: Whitespace[140,141] value=" "
    prelude[4]: Ident[141,143] value="h1"
    prelude[5]: Comma[143,144] value=","
    prelude[6]: Ident[144,146] value="h2"
    prelude[7]: Comma[146,147] value=","
    prelude[8]: Ident[147,149] value="h3"
  rules[3]: AtRule[151,279] name="custom-selector" name[152,167]
    prelude[0]: Whitespace[167,168] value=" "
    prelude[1]: Colon[168,169] value=":"
    prelude[2]: Ident[169,200] value="--very-long-custom-heading-name"
    prelude[3]: Whitespace[200,201] value=" "
    prelude[4]: Delim[201,202] value="."
    prelude[5]: Ident[202,226] value="first-long-selector-name"
    prelude[6]: Comma[226,227] value=","
    prelude[7]: Delim[227,228] value="."
    prelude[8]: Ident[228,253] value="second-long-selector-name"
    prelude[9]: Comma[253,254] value=","
    prelude[10]: Delim[254,255] value="."
    prelude[11]: Ident[255,279] value="third-long-selector-name"
  rules[4]: AtRule[281,409] name="supports" name[282,290] block[385,409]
    prelude[0]: Whitespace[290,291] value=" "
    prelude[1]: Function[291,384] name="selector" name[291,299]
      value[0]: Colon[300,301] value=":"
      value[1]: Function[301,383] name="is" name[301,303]
        value[0]: Delim[304,305] value="."
        value[1]: Ident[305,329] value="first-long-selector-name"
        value[2]: Comma[329,330] value=","
        value[3]: Delim[330,331] value="."
        value[4]: Ident[331,356] value="second-long-selector-name"
        value[5]: Comma[356,357] value=","
        value[6]: Delim[357,358] value="."
        value[7]: Ident[358,382] value="third-long-selector-name"
    prelude[2]: Whitespace[384,385] value=" "
    rules: QualifiedRule[387,407] block[393,407]
      prelude[0]: Delim[387,388] value="."
      prelude[1]: Ident[388,392] value="rule"
      prelude[2]: Whitespace[392,393] value=" "
      declarations: Declaration[395,404] name="color" name[395,400] value[401,404]
        value: Ident[401,404] value="red"
  rules[5]: AtRule[410,465] name="media" name[411,416] block[463,465]
    prelude[0]: Whitespace[416,417] value=" "
    prelude[1]: SimpleBlock[417,438] value="("
      value[0]: Ident[418,430] value="future-token"
      value[1]: Whitespace[430,433] value="   "
      value[2]: Colon[433,434] value=":"
      value[3]: Whitespace[434,436] value="  "
      value[4]: Ident[436,437] value="x"
    prelude[2]: Comma[438,439] value=","
    prelude[3]: Ident[439,445] value="screen"
    prelude[4]: Whitespace[445,446] value=" "
    prelude[5]: Ident[446,449] value="and"
    prelude[6]: Whitespace[449,450] value=" "
    prelude[7]: SimpleBlock[450,462] value="("
      value[0]: Ident[451,456] value="width"
      value[1]: Colon[456,457] value=":"
      value[2]: Dimension[457,461] name="px" value=10 integer name[459,461] value[457,459]
    prelude[8]: Whitespace[462,463] value=" "
  rules[6]: AtRule[466,489] name="unknown" name[467,474] block[487,489]
    prelude: Whitespace[486,487] value=" "
  rules[7]: AtRule[490,572] name="media" name[491,496] block[570,572]
    prelude[0]: Whitespace[496,497] value=" "
    prelude[1]: SimpleBlock[497,518] value="("
      value[0]: Ident[498,503] value="hover"
      value[1]: Whitespace[503,504] value=" "
    prelude[2]: Whitespace[518,519] value=" "
    prelude[3]: Ident[519,522] value="and"
    prelude[4]: Whitespace[522,523] value=" "
    prelude[5]: SimpleBlock[523,569] value="("
      value[0]: Ident[537,553] value="--small-viewport"
      value[1]: Whitespace[553,554] value=" "
    prelude[6]: Whitespace[569,570] value=" "
  rules[8]: AtRule[573,625] name="media" name[574,579] block[623,625]
    prelude[0]: Whitespace[579,580] value=" "
    prelude[1]: SimpleBlock[580,598] value="("
      value[0]: Ident[581,590] value="max-width"
      value[1]: Whitespace[590,592] value="  "
      value[2]: Colon[592,593] value=":"
      value[3]: Dimension[593,597] name="em" value=30 integer name[595,597] value[593,595]
    prelude[2]: Whitespace[598,599] value=" "
    prelude[3]: Ident[599,602] value="and"
    prelude[4]: Whitespace[602,603] value=" "
    prelude[5]: SimpleBlock[603,622] value="("
      value[0]: Whitespace[604,605] value=" "
      value[1]: Ident[605,614] value="min-width"
      value[2]: Whitespace[614,615] value="\n"
      value[3]: Colon[615,616] value=":"
      value[4]: Dimension[616,621] name="px" value=768 integer name[619,621] value[616,619]
    prelude[6]: Whitespace[622,623] value=" "
```

## prints {"mode":"beautify"}: code

```
@custom-media --small-viewport (max-width: 30em);
@media (--small-viewport) {
  .rule {
    color: blue;
  }
}
@custom-selector :--heading h1, h2, h3;
@custom-selector :--very-long-custom-heading-name
  .first-long-selector-name,
  .second-long-selector-name,
  .third-long-selector-name;
@supports selector(
  :is(
    .first-long-selector-name,
    .second-long-selector-name,
    .third-long-selector-name
  )
) {
  .rule {
    color: red;
  }
}
@media (future-token : x), screen and (width: 10px) {
}
@unknown /* header */ {
}
@media (hover /* boolean */) and (/* leading */--small-viewport /* trailing */) {
}
@media (max-width: 30em) and (min-width: 768px) {
}

```

## prints {"mode":"minify"}: code

```
@custom-media --small-viewport (width<=30em);@media (--small-viewport){.rule{color:blue}}@custom-selector :--heading h1,h2,h3;@custom-selector :--very-long-custom-heading-name .first-long-selector-name,.second-long-selector-name,.third-long-selector-name;@supports selector(:is(.first-long-selector-name,.second-long-selector-name,.third-long-selector-name)){.rule{color:red}}@unknown{}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@custom-media --small-viewport (max-width: 30em);
@media (--small-viewport) {
  .rule {
    color: blue;
  }
}
@custom-selector :--heading h1, h2, h3;
@custom-selector :--very-long-custom-heading-name
  .first-long-selector-name,
  .second-long-selector-name,
  .third-long-selector-name;
@supports selector(
  :is(
    .first-long-selector-name,
    .second-long-selector-name,
    .third-long-selector-name
  )
) {
  .rule {
    color: red;
  }
}
@media (future-token : x),
  screen and (width: 10px) {
}
@unknown /* header */ {
}
@media (hover /* boolean */) and (/* leading */--small-viewport /* trailing */) {
}
@media (max-width: 30em) and (min-width: 768px) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@custom-media --small-viewport (max-width: 30em);
@media (--small-viewport) {
    .rule {
        color: blue;
    }
}
@custom-selector :--heading h1, h2, h3;
@custom-selector :--very-long-custom-heading-name
    .first-long-selector-name,
    .second-long-selector-name,
    .third-long-selector-name;
@supports selector(
    :is(
        .first-long-selector-name,
        .second-long-selector-name,
        .third-long-selector-name
    )
) {
    .rule {
        color: red;
    }
}
@media (future-token : x),
    screen and (width: 10px) {
}
@unknown /* header */ {
}
@media (hover /* boolean */) and (/* leading */--small-viewport /* trailing */) {
}
@media (max-width: 30em) and (min-width: 768px) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@custom-media --small-viewport (width<=30em);@media (--small-viewport){.rule{color:blue}}@custom-selector :--heading h1,h2,h3;@custom-selector :--very-long-custom-heading-name .first-long-selector-name,.second-long-selector-name,.third-long-selector-name;@supports selector(:is(.first-long-selector-name,.second-long-selector-name,.third-long-selector-name)){.rule{color:red}}@unknown{}
```

## prints {"mode":"copy"}: code

```


@custom-media --small-viewport (max-width:30em);
@media (      --small-viewport    ) { .rule { color:blue; } }
@custom-selector :--heading h1,h2,h3;
@custom-selector :--very-long-custom-heading-name .first-long-selector-name,.second-long-selector-name,.third-long-selector-name;
@supports selector(:is(.first-long-selector-name,.second-long-selector-name,.third-long-selector-name)) { .rule { color:red; } }
@media (future-token   :  x),screen and (width:10px) {}
@unknown/* header */ {}
@media (hover /* boolean */) and (/* leading */--small-viewport /* trailing */) {}
@media (max-width  :30em) and ( min-width
:768px) {}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
@custom-media --small-viewport (max-width: 30em);
@media (--small-viewport) {
  .rule {
    color: blue;
  }
}
@custom-selector :--heading h1, h2, h3;
@custom-selector :--very-long-custom-heading-name
  .first-long-selector-name,
  .second-long-selector-name,
  .third-long-selector-name;
@supports selector(:is(.first-long-selector-name, .second-long-selector-name, .third-long-selector-name)) {
  .rule {
    color: red;
  }
}
@media (future-token : x), screen and (width: 10px) {
}
@unknown /* header */ {
}
@media (hover /* boolean */) and (/* leading */--small-viewport /* trailing */) {
}
@media (max-width: 30em) and (min-width: 768px) {
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
@custom-media --small-viewport (max-width: 30em);
@media (--small-viewport) {
  .rule {
    color: blue;
  }
}
@custom-selector :--heading h1, h2, h3;
@custom-selector :--very-long-custom-heading-name
  .first-long-selector-name,
  .second-long-selector-name,
  .third-long-selector-name;
@supports selector(
  :is(
    .first-long-selector-name,
    .second-long-selector-name,
    .third-long-selector-name
  )
) {
  .rule {
    color: red;
  }
}
@media (future-token : x), screen and (width: 10px) {
}
@unknown {
}
@media (hover) and (--small-viewport) {
}
@media (max-width: 30em) and (min-width: 768px) {
}

```
