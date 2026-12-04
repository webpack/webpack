## tokenizes: tokens

```
comment[0,61|2,59|0,2]/* whitespace[61,62] delim[62,63] ident[63,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,70] ident[70,75] colon[75,76] whitespace[76,77] ident[77,80] whitespace[80,81] right-curly-bracket[81,82] whitespace[82,83] comment[83,135|85,133|83,85]/* whitespace[135,136] delim[136,137] ident[137,141] comma[141,142] whitespace[142,143] delim[143,144] ident[144,148] whitespace[148,149] left-curly-bracket[149,150] whitespace[150,151] ident[151,157] colon[157,158] whitespace[158,159] number[159,160]integer whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] comment[163,237|165,235|163,165]/* whitespace[237,238] ident[238,239] colon[239,240] function[240,244|240,243] delim[244,245] ident[245,249] right-parenthesis[249,250] whitespace[250,251] left-curly-bracket[251,252] whitespace[252,253] ident[253,258] colon[258,259] whitespace[259,260] ident[260,263] whitespace[263,264] right-curly-bracket[264,265] whitespace[265,266] comment[266,336|268,334|266,268]/* whitespace[336,337] at-keyword[337,347|338,347] whitespace[347,348] ident[348,355] whitespace[355,356] left-curly-bracket[356,357] whitespace[357,358] ident[358,362] whitespace[362,363] left-curly-bracket[363,364] whitespace[364,365] ident[365,372] colon[372,373] whitespace[373,374] number[374,375]integer whitespace[375,376] right-curly-bracket[376,377] whitespace[377,378] right-curly-bracket[378,379] whitespace[379,380] at-keyword[380,390|381,390] whitespace[390,391] ident[391,398] whitespace[398,399] left-curly-bracket[399,400] whitespace[400,401] ident[401,405] whitespace[405,406] left-curly-bracket[406,407] whitespace[407,408] ident[408,415] colon[415,416] whitespace[416,417] number[417,418]integer whitespace[418,419] right-curly-bracket[419,420] whitespace[420,421] right-curly-bracket[421,422] whitespace[422,423] comment[423,486|425,484|423,425]/* whitespace[486,487] colon[487,488] ident[488,492] whitespace[492,493] left-curly-bracket[493,494] whitespace[494,495] ident[495,501] colon[501,502] whitespace[502,503] ident[503,506] semicolon[506,507] whitespace[507,508] ident[508,514] colon[514,515] whitespace[515,516] ident[516,520] whitespace[520,521] right-curly-bracket[521,522] whitespace[522,523] end=523
```

## parses: tree

```
Stylesheet[61,523]
  rules[0]: QualifiedRule[62,82] block[68,82]
    prelude[0]: Delim[62,63] value="."
    prelude[1]: Ident[63,67] value="gone"
    prelude[2]: Whitespace[67,68] value=" "
    declarations: Declaration[70,81] name="color" name[70,75] value[77,80]
      value: Ident[77,80] value="red"
  rules[1]: QualifiedRule[136,162] block[149,162]
    prelude[0]: Delim[136,137] value="."
    prelude[1]: Ident[137,141] value="gone"
    prelude[2]: Comma[141,142] value=","
    prelude[3]: Whitespace[142,143] value=" "
    prelude[4]: Delim[143,144] value="."
    prelude[5]: Ident[144,148] value="kept"
    prelude[6]: Whitespace[148,149] value=" "
    declarations: Declaration[151,161] name="margin" name[151,157] value[159,160]
      value: Number[159,160] value=0 integer value[159,160]
  rules[2]: QualifiedRule[238,265] block[251,265]
    prelude[0]: Ident[238,239] value="a"
    prelude[1]: Colon[239,240] value=":"
    prelude[2]: Function[240,250] name="not" name[240,243]
      value[0]: Delim[244,245] value="."
      value[1]: Ident[245,249] value="gone"
    prelude[3]: Whitespace[250,251] value=" "
    declarations: Declaration[253,264] name="color" name[253,258] value[260,263]
      value: Ident[260,263] value="red"
  rules[3]: AtRule[337,379] name="keyframes" name[338,347] block[356,379]
    prelude[0]: Whitespace[347,348] value=" "
    prelude[1]: Ident[348,355] value="gone-in"
    prelude[2]: Whitespace[355,356] value=" "
    rules: QualifiedRule[358,377] block[363,377]
      prelude[0]: Ident[358,362] value="from"
      prelude[1]: Whitespace[362,363] value=" "
      declarations: Declaration[365,376] name="opacity" name[365,372] value[374,375]
        value: Number[374,375] value=0 integer value[374,375]
  rules[4]: AtRule[380,422] name="keyframes" name[381,390] block[399,422]
    prelude[0]: Whitespace[390,391] value=" "
    prelude[1]: Ident[391,398] value="stay-in"
    prelude[2]: Whitespace[398,399] value=" "
    rules: QualifiedRule[401,420] block[406,420]
      prelude[0]: Ident[401,405] value="from"
      prelude[1]: Whitespace[405,406] value=" "
      declarations: Declaration[408,419] name="opacity" name[408,415] value[417,418]
        value: Number[417,418] value=0 integer value[417,418]
  rules[5]: QualifiedRule[487,522] block[493,522]
    prelude[0]: Colon[487,488] value=":"
    prelude[1]: Ident[488,492] value="root"
    prelude[2]: Whitespace[492,493] value=" "
    declarations[0]: Declaration[495,506] name="--gone" name[495,501] value[503,506]
      value: Ident[503,506] value="red"
    declarations[1]: Declaration[508,521] name="--kept" name[508,514] value[516,520]
      value: Ident[516,520] value="blue"
```

## prints {"mode":"minify"}: code

```
/*! a rule that can only match through a name nothing uses */.gone{color:red}/*! ...and the selectors of a list that still can */.gone,.kept{margin:0}/*! ...while a name a functional pseudo holds is not one the rule needs */a:not(.gone){color:red}/*! an `@keyframes` under an unused name, and one under a used name */@keyframes gone-in{0%{opacity:0}}@keyframes stay-in{0%{opacity:0}}/*! a custom property nothing reads, beside one that is read */:root{--gone:red;--kept:blue}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false,"unusedSymbols":["gone","gone-in","--gone"]}: code

```
/*! a rule that can only match through a name nothing uses *//*! ...and the selectors of a list that still can */.kept{margin:0}/*! ...while a name a functional pseudo holds is not one the rule needs */a:not(.gone){color:red}/*! an `@keyframes` under an unused name, and one under a used name */@keyframes stay-in{0%{opacity:0}}/*! a custom property nothing reads, beside one that is read */:root{--kept:blue}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/*! a rule that can only match through a name nothing uses */\n.gone { color: red }\n/*! ...and the selectors of a list that still can */\n.gone, .kept { margin: 0 }\n/*! ...while a name a functional pseudo holds is not one the rule needs */\na:not(.gone) { color: red }\n/*! an `@keyframes` under an unused name, and one under a used name */\n@keyframes gone-in { from { opacity: 0 } }\n@keyframes stay-in { from { opacity: 0 } }\n/*! a custom property nothing reads, beside one that is read */\n:root { --gone: red; --kept: blue }\n"],"names":[],"mappings":"iHAGA,yFAEA,6FAGA,gGAEA"}
```
