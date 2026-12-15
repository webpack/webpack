## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] string[12,15|13,14] function[15,20|15,19] ident[20,25] right-parenthesis[25,26] string[26,29|27,28] semicolon[29,30] whitespace[30,31] ident[31,38] colon[38,39] function[39,47|39,46] ident[47,54] right-parenthesis[54,55] string[55,58|56,57] semicolon[58,59] whitespace[59,60] ident[60,66] colon[66,67] string[67,70|68,69] string[70,73|71,72] string[73,76|74,75] string[76,79|77,78] semicolon[79,80] whitespace[80,81] ident[81,92] colon[92,93] string[93,96|94,95] string[96,99|97,98] semicolon[99,100] whitespace[100,101] ident[101,117] colon[117,118] function[118,128|118,127] string[128,135|129,134] dimension[135,137|135,136|136,137]integer comma[137,138] string[138,145|139,144] dimension[145,147|145,146|146,147]integer right-parenthesis[147,148] semicolon[148,149] whitespace[149,150] ident[150,157] colon[157,158] string[158,173|159,172] string[173,178|174,177] semicolon[178,179] whitespace[179,180] ident[180,187] colon[187,188] string[188,191|189,190] function[191,195|191,194] whitespace[195,196] ident[196,201] whitespace[201,202] comma[202,203] whitespace[203,204] string[204,207|205,206] whitespace[207,209] string[209,212|210,211] whitespace[212,213] right-parenthesis[213,214] semicolon[214,215] whitespace[215,216] ident[216,221] colon[221,222] string[222,225|223,224] string[225,228|226,227] semicolon[228,229] whitespace[229,230] ident[230,236] colon[236,237] function[237,245|237,244] string[245,248|246,247] string[248,251|249,250] right-parenthesis[251,252] semicolon[252,253] whitespace[253,254] right-curly-bracket[254,255] whitespace[255,256] at-keyword[256,266|257,266] whitespace[266,267] left-curly-bracket[267,268] whitespace[268,269] ident[269,272] colon[272,273] function[273,277|273,276] string[277,286|278,285] right-parenthesis[286,287] function[287,294|287,293] string[294,301|295,300] right-parenthesis[301,302] semicolon[302,303] whitespace[303,304] ident[304,315] colon[315,316] string[316,319|317,318] semicolon[319,320] whitespace[320,321] right-curly-bracket[321,322] whitespace[322,323] at-keyword[323,332|324,332] whitespace[332,333] left-parenthesis[333,334] ident[334,340] colon[340,341] string[341,344|342,343] string[344,347|345,346] right-parenthesis[347,348] whitespace[348,349] left-curly-bracket[349,350] right-curly-bracket[350,351] whitespace[351,352] at-keyword[352,362|353,362] whitespace[362,363] ident[363,366] string[366,375|367,374] semicolon[375,376] whitespace[376,377] ident[377,378] whitespace[378,379] left-curly-bracket[379,380] whitespace[380,381] ident[381,404] colon[404,405] string[405,411|406,410] number[411,414]integer semicolon[414,415] whitespace[415,416] ident[416,425] colon[425,426] function[426,437|426,436] dimension[437,440|437,438|438,440]integer right-parenthesis[440,441] function[441,447|441,446] number[447,448]integer right-parenthesis[448,449] semicolon[449,450] whitespace[450,451] right-curly-bracket[451,452] whitespace[452,453] delim[453,454] ident[454,460] whitespace[460,461] left-curly-bracket[461,462] whitespace[462,463] ident[463,471] colon[471,472] ident[472,475] whitespace[475,476] ident[476,480] string[480,487|481,486] semicolon[487,488] whitespace[488,489] right-curly-bracket[489,490] whitespace[490,491] at-keyword[491,499|492,499] string[499,506|500,505] semicolon[506,507] whitespace[507,508] delim[508,509] ident[509,515] whitespace[515,516] left-curly-bracket[516,517] whitespace[517,518] ident[518,530] colon[530,531] ident[531,534] whitespace[534,535] ident[535,539] string[539,546|540,545] semicolon[546,547] whitespace[547,548] right-curly-bracket[548,549] whitespace[549,550] at-keyword[550,560|551,560] whitespace[560,561] ident[561,564] whitespace[564,565] function[565,569|565,568] string[569,578|570,577] right-parenthesis[578,579] semicolon[579,580] whitespace[580,581] at-keyword[581,591|582,591] whitespace[591,592] ident[592,595] whitespace[595,596] url[596,601|600,600] semicolon[601,602] whitespace[602,603] delim[603,604] ident[604,608] whitespace[608,609] left-curly-bracket[609,610] whitespace[610,613] ident[613,632] colon[632,633] string[633,648|634,647] string[648,660|649,659] whitespace[660,665] string[665,680|666,679] semicolon[680,681] whitespace[681,682] right-curly-bracket[682,683] whitespace[683,684] end=684
```

## parses: tree

```
Stylesheet[0,684]
  rules[0]: QualifiedRule[0,255] block[2,255]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="content" name[4,11] value[12,29]
      value[0]: String[12,15] value="(" value[13,14]
      value[1]: Function[15,26] name="attr" name[15,19]
        value: Ident[20,25] value="title"
      value[2]: String[26,29] value=")" value[27,28]
    declarations[1]: Declaration[31,58] name="content" name[31,38] value[39,58]
      value[0]: Function[39,55] name="counter" name[39,46]
        value: Ident[47,54] value="section"
      value[1]: String[55,58] value="." value[56,57]
    declarations[2]: Declaration[60,79] name="quotes" name[60,66] value[67,79]
      value[0]: String[67,70] value="«" value[68,69]
      value[1]: String[70,73] value="»" value[71,72]
      value[2]: String[73,76] value="‹" value[74,75]
      value[3]: String[76,79] value="›" value[77,78]
    declarations[3]: Declaration[81,99] name="font-family" name[81,92] value[93,99]
      value[0]: String[93,96] value="A" value[94,95]
      value[1]: String[96,99] value="B" value[97,98]
    declarations[4]: Declaration[101,148] name="background-image" name[101,117] value[118,148]
      value: Function[118,148] name="image-set" name[118,127]
        value[0]: String[128,135] value="a.png" value[129,134]
        value[1]: Dimension[135,137] name="x" value=1 integer name[136,137] value[135,136]
        value[2]: Comma[137,138] value=","
        value[3]: String[138,145] value="b.png" value[139,144]
        value[4]: Dimension[145,147] name="x" value=2 integer name[146,147] value[145,146]
    declarations[5]: Declaration[150,178] name="content" name[150,157] value[158,178]
      value[0]: String[158,173] value="a:b/* text */" value[159,172]
      value[1]: String[173,178] value="c,d" value[174,177]
    declarations[6]: Declaration[180,214] name="content" name[180,187] value[188,214]
      value[0]: String[188,191] value="a" value[189,190]
      value[1]: Function[191,214] name="var" name[191,194]
        value[0]: Whitespace[195,196] value=" "
        value[1]: Ident[196,201] value="--raw"
        value[2]: Whitespace[201,202] value=" "
        value[3]: Comma[202,203] value=","
        value[4]: Whitespace[203,204] value=" "
        value[5]: String[204,207] value="B" value[205,206]
        value[6]: Whitespace[207,209] value="  "
        value[7]: String[209,212] value="C" value[210,211]
        value[8]: Whitespace[212,213] value=" "
    declarations[7]: Declaration[216,228] name="--raw" name[216,221] value[222,228]
      value[0]: String[222,225] value="A" value[223,224]
      value[1]: String[225,228] value="B" value[226,227]
    declarations[8]: Declaration[230,252] name="custom" name[230,236] value[237,252]
      value: Function[237,252] name="unknown" name[237,244]
        value[0]: String[245,248] value="A" value[246,247]
        value[1]: String[248,251] value="B" value[249,250]
  rules[1]: AtRule[256,322] name="font-face" name[257,266] block[267,322]
    prelude: Whitespace[266,267] value=" "
    declarations[0]: Declaration[269,302] name="src" name[269,272] value[273,302]
      value[0]: Function[273,287] name="url" name[273,276]
        value: String[277,286] value="a.woff2" value[278,285]
      value[1]: Function[287,302] name="format" name[287,293]
        value: String[294,301] value="woff2" value[295,300]
    declarations[1]: Declaration[304,319] name="font-family" name[304,315] value[316,319]
      value: String[316,319] value="A" value[317,318]
  rules[2]: AtRule[323,351] name="supports" name[324,332] block[349,351]
    prelude[0]: Whitespace[332,333] value=" "
    prelude[1]: SimpleBlock[333,348] value="("
      value[0]: Ident[334,340] value="quotes"
      value[1]: Colon[340,341] value=":"
      value[2]: String[341,344] value="a" value[342,343]
      value[3]: String[344,347] value="b" value[345,346]
    prelude[2]: Whitespace[348,349] value=" "
  rules[3]: AtRule[352,375] name="namespace" name[353,362]
    prelude[0]: Whitespace[362,363] value=" "
    prelude[1]: Ident[363,366] value="svg"
    prelude[2]: String[366,375] value="urn:svg" value[367,374]
  rules[4]: QualifiedRule[377,452] block[379,452]
    prelude[0]: Ident[377,378] value="a"
    prelude[1]: Whitespace[378,379] value=" "
    declarations[0]: Declaration[381,414] name="font-variation-settings" name[381,404] value[405,414]
      value[0]: String[405,411] value="wght" value[406,410]
      value[1]: Number[411,414] value=400 integer value[411,414]
    declarations[1]: Declaration[416,449] name="transform" name[416,425] value[426,449]
      value[0]: Function[426,441] name="translateX" name[426,436]
        value: Dimension[437,440] name="px" value=1 integer name[438,440] value[437,438]
      value[1]: Function[441,449] name="scale" name[441,446]
        value: Number[447,448] value=2 integer value[447,448]
  rules[5]: QualifiedRule[453,490] block[461,490]
    prelude[0]: Delim[453,454] value="."
    prelude[1]: Ident[454,460] value="module"
    prelude[2]: Whitespace[460,461] value=" "
    declarations: Declaration[463,487] name="composes" name[463,471] value[472,487]
      value[0]: Ident[472,475] value="foo"
      value[1]: Whitespace[475,476] value=" "
      value[2]: Ident[476,480] value="from"
      value[3]: String[480,487] value="x.css" value[481,486]
  rules[6]: AtRule[491,506] name="charset" name[492,499]
    prelude: String[499,506] value="UTF-8" value[500,505]
  rules[7]: QualifiedRule[508,549] block[516,549]
    prelude[0]: Delim[508,509] value="."
    prelude[1]: Ident[509,515] value="module"
    prelude[2]: Whitespace[515,516] value=" "
    declarations: Declaration[518,546] name="compose-with" name[518,530] value[531,546]
      value[0]: Ident[531,534] value="foo"
      value[1]: Whitespace[534,535] value=" "
      value[2]: Ident[535,539] value="from"
      value[3]: String[539,546] value="x.css" value[540,545]
  rules[8]: AtRule[550,579] name="namespace" name[551,560]
    prelude[0]: Whitespace[560,561] value=" "
    prelude[1]: Ident[561,564] value="svg"
    prelude[2]: Whitespace[564,565] value=" "
    prelude[3]: Function[565,579] name="url" name[565,568]
      value: String[569,578] value="urn:svg" value[570,577]
  rules[9]: AtRule[581,601] name="namespace" name[582,591]
    prelude[0]: Whitespace[591,592] value=" "
    prelude[1]: Ident[592,595] value="svg"
    prelude[2]: Whitespace[595,596] value=" "
    prelude[3]: Url[596,601] value[600,600]
  rules[10]: QualifiedRule[603,683] block[609,683]
    prelude[0]: Delim[603,604] value="."
    prelude[1]: Ident[604,608] value="grid"
    prelude[2]: Whitespace[608,609] value=" "
    declarations: Declaration[613,680] name="grid-template-areas" name[613,632] value[633,680]
      value[0]: String[633,648] value="header header" value[634,647]
      value[1]: String[648,660] value="main aside" value[649,659]
      value[2]: Whitespace[660,665] value="\n    "
      value[3]: String[665,680] value="footer footer" value[666,679]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "(" attr(title) ")";
  content: counter(section) ".";
  quotes: "«" "»" "‹" "›";
  font-family: "A" "B";
  background-image: image-set("a.png" 1x, "b.png" 2x);
  content: "a:b/* text */" "c,d";
  content: "a" var(--raw, "B" "C");
  --raw: "A""B";
  custom: unknown("A" "B");
}
@font-face {
  src: url("a.woff2") format("woff2");
  font-family: "A";
}
@supports (quotes: "a" "b") {
}
@namespace svg "urn:svg";
a {
  font-variation-settings: "wght" 400;
  transform: translateX(1px) scale(2);
}
.module {
  composes: foo from"x.css";
}
@charset"UTF-8";
.module {
  compose-with: foo from"x.css";
}
@namespace svg url("urn:svg");
@namespace svg url();
.grid {
  grid-template-areas:
    "header header" "main aside"
    "footer footer";
}

```

## prints {"mode":"minify"}: code

```
a{content:"("attr(title)")";content:counter(section)".";quotes:"«""»""‹""›";font-family:"A""B";background-image:image-set("a.png"1x,"b.png"2x);content:"a:b/* text */""c,d";content:"a"var(--raw,"B" "C");--raw:"A""B";custom:unknown("A""B")}@font-face{src:url(a.woff2)format("woff2");font-family:A}@namespace svg"urn:svg";a{font-variation-settings:"wght"400;transform:translate(1px)scale(2)}.module{composes:foo from"x.css";compose-with:foo from"x.css"}@namespace svg url(urn:svg);@namespace svg url();.grid{grid-template-areas:"header header""main aside""footer footer"}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  content: "(" attr(title) ")";
  content: counter(section) ".";
  quotes: "«" "»" "‹" "›";
  font-family: "A" "B";
  background-image: image-set(
    "a.png" 1x,
    "b.png" 2x
  );
  content: "a:b/* text */" "c,d";
  content: "a" var(--raw, "B" "C");
  --raw: "A""B";
  custom: unknown("A" "B");
}
@font-face {
  src: url("a.woff2") format("woff2");
  font-family: "A";
}
@supports (quotes: "a" "b") {
}
@namespace svg "urn:svg";
a {
  font-variation-settings: "wght" 400;
  transform: translateX(1px) scale(2);
}
.module {
  composes: foo from"x.css";
}
@charset"UTF-8";
.module {
  compose-with: foo from"x.css";
}
@namespace svg url("urn:svg");
@namespace svg url();
.grid {
  grid-template-areas:
    "header header" "main aside"
    "footer footer";
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    content: "(" attr(title) ")";
    content: counter(section) ".";
    quotes: "«" "»" "‹" "›";
    font-family: "A" "B";
    background-image: image-set(
        "a.png" 1x,
        "b.png" 2x
    );
    content: "a:b/* text */" "c,d";
    content: "a" var(--raw, "B" "C");
    --raw: "A""B";
    custom: unknown("A" "B");
}
@font-face {
    src: url("a.woff2") format("woff2");
    font-family: "A";
}
@supports (quotes: "a" "b") {
}
@namespace svg "urn:svg";
a {
    font-variation-settings: "wght" 400;
    transform: translateX(1px) scale(2);
}
.module {
    composes: foo from"x.css";
}
@charset"UTF-8";
.module {
    compose-with: foo from"x.css";
}
@namespace svg url("urn:svg");
@namespace svg url();
.grid {
    grid-template-areas:
        "header header" "main aside"
        "footer footer";
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{content:"("attr(title)")";content:counter(section)".";quotes:"«""»""‹""›";font-family:"A""B";background-image:image-set("a.png"1x,"b.png"2x);content:"a:b/* text */""c,d";content:"a"var(--raw,"B" "C");--raw:"A""B";custom:unknown("A""B")}@font-face{src:url(a.woff2)format("woff2");font-family:A}@namespace svg"urn:svg";a{font-variation-settings:"wght"400;transform:translate(1px)scale(2)}.module{composes:foo from"x.css";compose-with:foo from"x.css"}@namespace svg url(urn:svg);@namespace svg url();.grid{grid-template-areas:"header header""main aside""footer footer"}
```

## prints {"mode":"copy"}: code

```
a {
content:"("attr(title)")";
content:counter(section)".";
quotes:"«""»""‹""›";
font-family:"A""B";
background-image:image-set("a.png"1x,"b.png"2x);
content:"a:b/* text */""c,d";
content:"a"var( --raw , "B"  "C" );
--raw:"A""B";
custom:unknown("A""B");
}
@font-face { src:url("a.woff2")format("woff2"); font-family:"A"; }
@supports (quotes:"a""b") {}
@namespace svg"urn:svg";
a { font-variation-settings:"wght"400; transform:translateX(1px)scale(2); }
.module { composes:foo from"x.css"; }
@charset"UTF-8";
.module { compose-with:foo from"x.css"; }
@namespace svg url("urn:svg");
@namespace svg url();
.grid {
  grid-template-areas:"header header""main aside"
    "footer footer";
}

```
