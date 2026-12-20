## tokenizes: tokens

```
comment[0,144|2,142|0,2]/* whitespace[144,146] comment[146,216|148,214|146,148]/* whitespace[216,217] delim[217,218] ident[218,221] whitespace[221,222] left-curly-bracket[222,223] whitespace[223,224] ident[224,236] colon[236,237] whitespace[237,238] dimension[238,242|238,240|240,242]integer semicolon[242,243] whitespace[243,244] ident[244,256] colon[256,257] whitespace[257,258] number[258,259]integer semicolon[259,260] whitespace[260,261] ident[261,271] colon[271,272] whitespace[272,273] dimension[273,276|273,274|274,276]integer whitespace[276,277] right-curly-bracket[277,278] whitespace[278,279] comment[279,327|281,325|279,281]/* whitespace[327,328] delim[328,329] ident[329,332] whitespace[332,333] left-curly-bracket[333,334] whitespace[334,335] ident[335,346] colon[346,347] whitespace[347,348] dimension[348,351|348,349|349,351]integer whitespace[351,352] ident[352,357] whitespace[357,358] ident[358,361] semicolon[361,362] whitespace[362,363] ident[363,374] colon[374,375] whitespace[375,376] ident[376,383] semicolon[383,384] whitespace[384,385] ident[385,392] colon[392,393] whitespace[393,394] number[394,395]integer whitespace[395,396] right-curly-bracket[396,397] whitespace[397,398] comment[398,463|400,461|398,400]/* whitespace[463,464] delim[464,465] ident[465,468] whitespace[468,469] left-curly-bracket[469,470] whitespace[470,471] ident[471,486] colon[486,487] whitespace[487,488] ident[488,494] semicolon[494,495] whitespace[495,496] ident[496,503] colon[503,504] whitespace[504,505] ident[505,509] whitespace[509,510] right-curly-bracket[510,511] whitespace[511,512] end=512
```

## parses: tree

```
Stylesheet[144,512]
  rules[0]: QualifiedRule[217,278] block[222,278]
    prelude[0]: Delim[217,218] value="."
    prelude[1]: Ident[218,221] value="t01"
    prelude[2]: Whitespace[221,222] value=" "
    declarations[0]: Declaration[224,242] name="column-width" name[224,236] value[238,242]
      value: Dimension[238,242] name="em" value=12 integer name[240,242] value[238,240]
    declarations[1]: Declaration[244,259] name="column-count" name[244,256] value[258,259]
      value: Number[258,259] value=3 integer value[258,259]
    declarations[2]: Declaration[261,277] name="column-gap" name[261,271] value[273,276]
      value: Dimension[273,276] name="em" value=1 integer name[274,276] value[273,274]
  rules[1]: QualifiedRule[328,397] block[333,397]
    prelude[0]: Delim[328,329] value="."
    prelude[1]: Ident[329,332] value="t02"
    prelude[2]: Whitespace[332,333] value=" "
    declarations[0]: Declaration[335,361] name="column-rule" name[335,346] value[348,361]
      value[0]: Dimension[348,351] name="px" value=1 integer name[349,351] value[348,349]
      value[1]: Whitespace[351,352] value=" "
      value[2]: Ident[352,357] value="solid"
      value[3]: Whitespace[357,358] value=" "
      value[4]: Ident[358,361] value="red"
    declarations[1]: Declaration[363,383] name="column-fill" name[363,374] value[376,383]
      value: Ident[376,383] value="balance"
    declarations[2]: Declaration[385,396] name="columns" name[385,392] value[394,395]
      value: Number[394,395] value=2 integer value[394,395]
  rules[2]: QualifiedRule[464,511] block[469,511]
    prelude[0]: Delim[464,465] value="."
    prelude[1]: Ident[465,468] value="t03"
    prelude[2]: Whitespace[468,469] value=" "
    declarations[0]: Declaration[471,494] name="text-align-last" name[471,486] value[488,494]
      value: Ident[488,494] value="center"
    declarations[1]: Declaration[496,510] name="hyphens" name[496,503] value[505,509]
      value: Ident[505,509] value="auto"
```

## prints {"mode":"beautify"}: code

```
/* Firefox 51 is the last release whose parser knows multi-column by its `-moz-`
   spelling alone: the standard names arrive together in 52. */

/*! the whole module keeps its prefix, `column-width` with the rest */
.t01 {
  column-width: 12em;
  column-count: 3;
  column-gap: 1em;
}
/*! including the longhands and the shorthand */
.t02 {
  column-rule: 1px solid red;
  column-fill: balance;
  columns: 2;
}
/*! a property Gecko 51 already reads unprefixed keeps no copy */
.t03 {
  text-align-last: center;
  hyphens: auto;
}

```

## prints {"mode":"minify"}: code

```
/*! the whole module keeps its prefix, `column-width` with the rest */.t01{column-width:12em;column-count:3;column-gap:1em}/*! including the longhands and the shorthand */.t02{column-rule:1px solid red;column-fill:balance;columns:2}/*! a property Gecko 51 already reads unprefixed keeps no copy */.t03{text-align-last:center;hyphens:auto}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 51"]}}: code

```
/*! the whole module keeps its prefix, `column-width` with the rest */.t01{-moz-column-width:12em;column-width:12em;-moz-column-count:3;column-count:3;-moz-column-gap:1em;column-gap:1em}/*! including the longhands and the shorthand */.t02{-moz-column-rule:1px solid red;column-rule:1px solid red;-moz-column-fill:balance;column-fill:balance;-moz-columns:2;columns:2}/*! a property Gecko 51 already reads unprefixed keeps no copy */.t03{text-align-last:center;hyphens:auto}
```

## prints {"mode":"copy"}: code

```
/* Firefox 51 is the last release whose parser knows multi-column by its `-moz-`
   spelling alone: the standard names arrive together in 52. */

/*! the whole module keeps its prefix, `column-width` with the rest */
.t01 { column-width: 12em; column-count: 3; column-gap: 1em }
/*! including the longhands and the shorthand */
.t02 { column-rule: 1px solid red; column-fill: balance; columns: 2 }
/*! a property Gecko 51 already reads unprefixed keeps no copy */
.t03 { text-align-last: center; hyphens: auto }

```
