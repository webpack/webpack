## tokenizes: tokens

```
comment[0,159|2,157|0,2]/* whitespace[159,161] comment[161,215|163,213|161,163]/* whitespace[215,216] delim[216,217] ident[217,220] whitespace[220,221] left-curly-bracket[221,222] whitespace[222,223] ident[223,230] colon[230,231] whitespace[231,232] ident[232,236] semicolon[236,237] whitespace[237,238] ident[238,249] colon[249,250] whitespace[250,251] ident[251,261] semicolon[261,262] whitespace[262,263] ident[263,278] colon[278,279] whitespace[279,280] ident[280,293] whitespace[293,294] right-curly-bracket[294,295] whitespace[295,296] comment[296,340|298,338|296,298]/* whitespace[340,341] delim[341,342] ident[342,345] whitespace[345,346] left-curly-bracket[346,347] whitespace[347,348] ident[348,355] colon[355,356] whitespace[356,357] ident[357,368] semicolon[368,369] whitespace[369,370] ident[370,384] colon[384,385] whitespace[385,386] ident[386,400] whitespace[400,401] right-curly-bracket[401,402] whitespace[402,403] comment[403,481|405,479|403,405]/* whitespace[481,482] delim[482,483] ident[483,486] whitespace[486,487] left-curly-bracket[487,488] whitespace[488,489] ident[489,493] colon[493,494] whitespace[494,495] number[495,496]integer semicolon[496,497] whitespace[497,498] ident[498,503] colon[503,504] whitespace[504,505] number[505,506]integer whitespace[506,507] right-curly-bracket[507,508] whitespace[508,509] delim[509,510] ident[510,513] whitespace[513,514] left-curly-bracket[514,515] whitespace[515,516] ident[516,520] colon[520,521] whitespace[521,522] number[522,523]integer whitespace[523,524] number[524,525]integer whitespace[525,526] percentage[526,528|526,527]integer semicolon[528,529] whitespace[529,530] ident[530,535] colon[535,536] whitespace[536,537] number[537,538]integer whitespace[538,539] right-curly-bracket[539,540] whitespace[540,541] delim[541,542] ident[542,545] whitespace[545,546] left-curly-bracket[546,547] whitespace[547,548] ident[548,552] colon[552,553] whitespace[553,554] ident[554,558] whitespace[558,559] right-curly-bracket[559,560] whitespace[560,561] delim[561,562] ident[562,565] whitespace[565,566] left-curly-bracket[566,567] whitespace[567,568] ident[568,572] colon[572,573] whitespace[573,574] ident[574,578] whitespace[578,579] right-curly-bracket[579,580] whitespace[580,581] comment[581,662|583,660|581,583]/* whitespace[662,663] delim[663,664] ident[664,667] whitespace[667,668] left-curly-bracket[668,669] whitespace[669,670] ident[670,674] colon[674,675] whitespace[675,676] dimension[676,680|676,678|678,680]integer semicolon[680,681] whitespace[681,682] ident[682,687] colon[687,688] whitespace[688,689] number[689,691]integer whitespace[691,692] right-curly-bracket[692,693] whitespace[693,694] comment[694,750|696,748|694,696]/* whitespace[750,751] delim[751,752] ident[752,755] whitespace[755,756] left-curly-bracket[756,757] whitespace[757,758] ident[758,773] colon[773,774] whitespace[774,775] ident[775,787] whitespace[787,788] right-curly-bracket[788,789] whitespace[789,790] end=790
```

## parses: tree

```
Stylesheet[159,790]
  rules[0]: QualifiedRule[216,295] block[221,295]
    prelude[0]: Delim[216,217] value="."
    prelude[1]: Ident[217,220] value="t01"
    prelude[2]: Whitespace[220,221] value=" "
    declarations[0]: Declaration[223,236] name="display" name[223,230] value[232,236]
      value: Ident[232,236] value="flex"
    declarations[1]: Declaration[238,261] name="align-items" name[238,249] value[251,261]
      value: Ident[251,261] value="flex-start"
    declarations[2]: Declaration[263,294] name="justify-content" name[263,278] value[280,293]
      value: Ident[280,293] value="space-between"
  rules[1]: QualifiedRule[341,402] block[346,402]
    prelude[0]: Delim[341,342] value="."
    prelude[1]: Ident[342,345] value="t02"
    prelude[2]: Whitespace[345,346] value=" "
    declarations[0]: Declaration[348,368] name="display" name[348,355] value[357,368]
      value: Ident[357,368] value="inline-flex"
    declarations[1]: Declaration[370,401] name="flex-direction" name[370,384] value[386,400]
      value: Ident[386,400] value="column-reverse"
  rules[2]: QualifiedRule[482,508] block[487,508]
    prelude[0]: Delim[482,483] value="."
    prelude[1]: Ident[483,486] value="t03"
    prelude[2]: Whitespace[486,487] value=" "
    declarations[0]: Declaration[489,496] name="flex" name[489,493] value[495,496]
      value: Number[495,496] value=1 integer value[495,496]
    declarations[1]: Declaration[498,507] name="order" name[498,503] value[505,506]
      value: Number[505,506] value=2 integer value[505,506]
  rules[3]: QualifiedRule[509,540] block[514,540]
    prelude[0]: Delim[509,510] value="."
    prelude[1]: Ident[510,513] value="t05"
    prelude[2]: Whitespace[513,514] value=" "
    declarations[0]: Declaration[516,528] name="flex" name[516,520] value[522,528]
      value[0]: Number[522,523] value=2 integer value[522,523]
      value[1]: Whitespace[523,524] value=" "
      value[2]: Number[524,525] value=1 integer value[524,525]
      value[3]: Whitespace[525,526] value=" "
      value[4]: Percentage[526,528] value=0 integer value[526,527]
    declarations[1]: Declaration[530,539] name="order" name[530,535] value[537,538]
      value: Number[537,538] value=0 integer value[537,538]
  rules[4]: QualifiedRule[541,560] block[546,560]
    prelude[0]: Delim[541,542] value="."
    prelude[1]: Ident[542,545] value="t06"
    prelude[2]: Whitespace[545,546] value=" "
    declarations: Declaration[548,559] name="flex" name[548,552] value[554,558]
      value: Ident[554,558] value="auto"
  rules[5]: QualifiedRule[561,580] block[566,580]
    prelude[0]: Delim[561,562] value="."
    prelude[1]: Ident[562,565] value="t07"
    prelude[2]: Whitespace[565,566] value=" "
    declarations: Declaration[568,579] name="flex" name[568,572] value[574,578]
      value: Ident[574,578] value="none"
  rules[6]: QualifiedRule[663,693] block[668,693]
    prelude[0]: Delim[663,664] value="."
    prelude[1]: Ident[664,667] value="t08"
    prelude[2]: Whitespace[667,668] value=" "
    declarations[0]: Declaration[670,680] name="flex" name[670,674] value[676,680]
      value: Dimension[676,680] name="px" value=10 integer name[678,680] value[676,678]
    declarations[1]: Declaration[682,692] name="order" name[682,687] value[689,691]
      value: Number[689,691] value=-1 integer value[689,691]
  rules[7]: QualifiedRule[751,789] block[756,789]
    prelude[0]: Delim[751,752] value="."
    prelude[1]: Ident[752,755] value="t04"
    prelude[2]: Whitespace[755,756] value=" "
    declarations: Declaration[758,788] name="justify-content" name[758,773] value[775,787]
      value: Ident[775,787] value="space-evenly"
```

## prints {"mode":"beautify"}: code

```
/* Android 4.3 and Firefox 20 read the 2009 flexbox draft, which named every
   property anew and read `display: -webkit-box` / `-moz-box` as the container. */

/*! a container, and the keywords the draft renamed */
.t01 {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
/*! one direction is two properties there */
.t02 {
  display: inline-flex;
  flex-direction: column-reverse;
}
/*! `box-flex` reads the grow factor, and `box-ordinal-group` counts from 1 */
.t03 {
  flex: 1;
  order: 2;
}
.t05 {
  flex: 2 1 0%;
  order: 0;
}
.t06 {
  flex: auto;
}
.t07 {
  flex: none;
}
/*! neither reads a number it cannot be given: a negative group, a basis alone */
.t08 {
  flex: 10px;
  order: -1;
}
/*! a value the draft cannot read gets no copy at all */
.t04 {
  justify-content: space-evenly;
}

```

## prints {"mode":"minify"}: code

```
/*! a container, and the keywords the draft renamed */.t01{align-items:flex-start;justify-content:space-between;display:flex}/*! one direction is two properties there */.t02{flex-direction:column-reverse;display:inline-flex}/*! `box-flex` reads the grow factor, and `box-ordinal-group` counts from 1 */.t03{flex:1;order:2}.t05{flex:2;order:0}.t06{flex:auto}.t07{flex:none}/*! neither reads a number it cannot be given: a negative group, a basis alone */.t08{flex:10px;order:-1}/*! a value the draft cannot read gets no copy at all */.t04{justify-content:space-evenly}
```

## prints {"mode":"minify","environment":{"browsers":["android 4.2-4.3","firefox 20"]}}: code

```
/*! a container, and the keywords the draft renamed */.t01{-webkit-box-align:start;-moz-box-align:start;align-items:flex-start;-webkit-box-pack:justify;-moz-box-pack:justify;justify-content:space-between;display:-webkit-box;display:-moz-box;display:flex}/*! one direction is two properties there */.t02{-webkit-box-orient:vertical;-webkit-box-direction:reverse;-moz-box-orient:vertical;-moz-box-direction:reverse;flex-direction:column-reverse;display:-webkit-inline-box;display:-moz-inline-box;display:inline-flex}/*! `box-flex` reads the grow factor, and `box-ordinal-group` counts from 1 */.t03{-webkit-box-flex:1;-moz-box-flex:1;flex:1;-webkit-box-ordinal-group:3;-moz-box-ordinal-group:3;order:2}.t05{-webkit-box-flex:2;-moz-box-flex:2;flex:2;-webkit-box-ordinal-group:1;-moz-box-ordinal-group:1;order:0}.t06{-webkit-box-flex:1;-moz-box-flex:1;flex:auto}.t07{-webkit-box-flex:0;-moz-box-flex:0;flex:none}/*! neither reads a number it cannot be given: a negative group, a basis alone */.t08{flex:10px;order:-1}/*! a value the draft cannot read gets no copy at all */.t04{justify-content:space-evenly}
```

## prints {"mode":"copy"}: code

```
/* Android 4.3 and Firefox 20 read the 2009 flexbox draft, which named every
   property anew and read `display: -webkit-box` / `-moz-box` as the container. */

/*! a container, and the keywords the draft renamed */
.t01 { display: flex; align-items: flex-start; justify-content: space-between }
/*! one direction is two properties there */
.t02 { display: inline-flex; flex-direction: column-reverse }
/*! `box-flex` reads the grow factor, and `box-ordinal-group` counts from 1 */
.t03 { flex: 1; order: 2 }
.t05 { flex: 2 1 0%; order: 0 }
.t06 { flex: auto }
.t07 { flex: none }
/*! neither reads a number it cannot be given: a negative group, a basis alone */
.t08 { flex: 10px; order: -1 }
/*! a value the draft cannot read gets no copy at all */
.t04 { justify-content: space-evenly }

```
