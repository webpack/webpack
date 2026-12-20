## tokenizes: tokens

```
comment[0,141|2,139|0,2]/* whitespace[141,142] delim[142,143] ident[143,144] whitespace[144,145] left-curly-bracket[145,146] whitespace[146,147] ident[147,152] colon[152,153] whitespace[153,154] function[154,165|154,164] hash[165,169|166,169]# comma[169,170] whitespace[170,171] hash[171,175|172,175] right-parenthesis[175,176] whitespace[176,177] right-curly-bracket[177,178] whitespace[178,180] comment[180,244|182,242|180,182]/* whitespace[244,245] colon[245,246] ident[246,250] whitespace[250,251] left-curly-bracket[251,252] whitespace[252,253] ident[253,265] colon[265,266] whitespace[266,267] ident[267,272] whitespace[272,273] ident[273,277] semicolon[277,278] whitespace[278,279] ident[279,284] colon[284,285] whitespace[285,286] number[286,287]integer whitespace[287,288] right-curly-bracket[288,289] whitespace[289,291] comment[291,404|293,402|291,293]/* whitespace[404,405] delim[405,406] ident[406,420] whitespace[420,421] left-curly-bracket[421,422] whitespace[422,423] ident[423,435] colon[435,436] whitespace[436,437] ident[437,442] whitespace[442,443] ident[443,447] semicolon[447,448] whitespace[448,449] ident[449,464] colon[464,465] whitespace[465,466] ident[466,473] semicolon[473,474] whitespace[474,475] ident[475,489] colon[489,490] whitespace[490,491] right-curly-bracket[491,492] whitespace[492,493] delim[493,494] ident[494,501] whitespace[501,502] left-curly-bracket[502,503] whitespace[503,504] ident[504,509] colon[509,510] whitespace[510,511] function[511,522|511,521] hash[522,526|523,526]# comma[526,527] whitespace[527,528] hash[528,532|529,532] right-parenthesis[532,533] whitespace[533,534] right-curly-bracket[534,535] whitespace[535,537] comment[537,612|539,610|537,539]/* whitespace[612,613] delim[613,614] ident[614,631] whitespace[631,632] left-curly-bracket[632,633] whitespace[633,634] ident[634,639] colon[639,640] whitespace[640,641] ident[641,644] whitespace[644,645] right-curly-bracket[645,646] whitespace[646,648] comment[648,731|650,729|648,650]/* whitespace[731,732] delim[732,733] ident[733,741] whitespace[741,742] left-curly-bracket[742,743] whitespace[743,744] ident[744,756] colon[756,757] whitespace[757,758] ident[758,763] whitespace[763,764] ident[764,768] semicolon[768,769] whitespace[769,770] ident[770,785] colon[785,786] whitespace[786,787] ident[787,790] whitespace[790,791] right-curly-bracket[791,792] whitespace[792,794] comment[794,874|796,872|794,796]/* whitespace[874,875] delim[875,876] ident[876,883] whitespace[883,884] left-curly-bracket[884,885] whitespace[885,886] ident[886,891] colon[891,892] whitespace[892,893] function[893,904|893,903] hash[904,908|905,908]# comma[908,909] whitespace[909,910] hash[910,914|911,914] right-parenthesis[914,915] whitespace[915,916] right-curly-bracket[916,917] whitespace[917,918] end=918
```

## parses: tree

```
Stylesheet[141,918]
  rules[0]: QualifiedRule[142,178] block[145,178]
    prelude[0]: Delim[142,143] value="."
    prelude[1]: Ident[143,144] value="a"
    prelude[2]: Whitespace[144,145] value=" "
    declarations: Declaration[147,177] name="color" name[147,152] value[154,176]
      value: Function[154,176] name="light-dark" name[154,164]
        value[0]: Hash[165,169] value="fff" id name[166,169]
        value[1]: Comma[169,170] value=","
        value[2]: Whitespace[170,171] value=" "
        value[3]: Hash[171,175] value="000" name[172,175]
  rules[1]: QualifiedRule[245,289] block[251,289]
    prelude[0]: Colon[245,246] value=":"
    prelude[1]: Ident[246,250] value="root"
    prelude[2]: Whitespace[250,251] value=" "
    declarations[0]: Declaration[253,277] name="color-scheme" name[253,265] value[267,277]
      value[0]: Ident[267,272] value="light"
      value[1]: Whitespace[272,273] value=" "
      value[2]: Ident[273,277] value="dark"
    declarations[1]: Declaration[279,288] name="--own" name[279,284] value[286,287]
      value: Number[286,287] value=1 integer value[286,287]
  rules[2]: QualifiedRule[405,492] block[421,492]
    prelude[0]: Delim[405,406] value="."
    prelude[1]: Ident[406,420] value="scheme-written"
    prelude[2]: Whitespace[420,421] value=" "
    declarations[0]: Declaration[423,447] name="color-scheme" name[423,435] value[437,447]
      value[0]: Ident[437,442] value="light"
      value[1]: Whitespace[442,443] value=" "
      value[2]: Ident[443,447] value="dark"
    declarations[1]: Declaration[449,473] name="--webpack-light" name[449,464] value[466,473]
      value: Ident[466,473] value="initial"
    declarations[2]: Declaration[475,491] name="--webpack-dark" name[475,489]
  rules[3]: QualifiedRule[493,535] block[502,535]
    prelude[0]: Delim[493,494] value="."
    prelude[1]: Ident[494,501] value="written"
    prelude[2]: Whitespace[501,502] value=" "
    declarations: Declaration[504,534] name="color" name[504,509] value[511,533]
      value: Function[511,533] name="light-dark" name[511,521]
        value[0]: Hash[522,526] value="eee" id name[523,526]
        value[1]: Comma[526,527] value=","
        value[2]: Whitespace[527,528] value=" "
        value[3]: Hash[528,532] value="111" name[529,532]
  rules[4]: QualifiedRule[613,646] block[632,646]
    prelude[0]: Delim[613,614] value="."
    prelude[1]: Ident[614,631] value="scheme-light-dark"
    prelude[2]: Whitespace[631,632] value=" "
    declarations: Declaration[634,645] name="color" name[634,639] value[641,644]
      value: Ident[641,644] value="red"
  rules[5]: QualifiedRule[732,792] block[742,792]
    prelude[0]: Delim[732,733] value="."
    prelude[1]: Ident[733,741] value="authored"
    prelude[2]: Whitespace[741,742] value=" "
    declarations[0]: Declaration[744,768] name="color-scheme" name[744,756] value[758,768]
      value[0]: Ident[758,763] value="light"
      value[1]: Whitespace[763,764] value=" "
      value[2]: Ident[764,768] value="dark"
    declarations[1]: Declaration[770,791] name="--webpack-light" name[770,785] value[787,790]
      value: Ident[787,790] value="red"
  rules[6]: QualifiedRule[875,917] block[884,917]
    prelude[0]: Delim[875,876] value="."
    prelude[1]: Ident[876,883] value="shouted"
    prelude[2]: Whitespace[883,884] value=" "
    declarations: Declaration[886,916] name="color" name[886,891] value[893,915]
      value: Function[893,915] name="LIGHT-DARK" name[893,903]
        value[0]: Hash[904,908] value="abc" id name[905,908]
        value[1]: Comma[908,909] value=","
        value[2]: Whitespace[909,910] value=" "
        value[3]: Hash[910,914] value="123" name[911,914]
```

## prints {"mode":"beautify"}: code

```
/* The lowering writes a pair of custom properties and a rule defaulting them.
   Its own output has to be what a second pass would write. */
.a {
  color: light-dark(#fff, #000);
}

/* A block that states the scheme carries the toggle instead. */
:root {
  color-scheme: light dark;
  --own: 1;
}

/* One that already carries the pair is one a lowering pass wrote, so nothing
   is added to it a second time. */
.scheme-written {
  color-scheme: light dark;
  --webpack-light: initial;
  --webpack-dark: ;
}
.written {
  color: light-dark(#eee, #111);
}

/* The name holds the same text the function does, and turns nothing on. */
.scheme-light-dark {
  color: red;
}

/* A name the author chose, not the pair this writes — the toggle still goes in. */
.authored {
  color-scheme: light dark;
  --webpack-light: red;
}

/* The call, spelled as the spec allows: a function name is case-insensitive. */
.shouted {
  color: light-dark(#abc, #123);
}

```

## prints {"mode":"minify"}: code

```
.a{color:light-dark(#fff,#000)}:root{color-scheme:light dark;--own:1}.scheme-written{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}.written{color:light-dark(#eee,#111)}.scheme-light-dark{color:red}.authored{color-scheme:light dark;--webpack-light:red}.shouted{color:light-dark(#abc,#123)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}:root{color-scheme:light dark;--own:1;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){:root{--webpack-light:;--webpack-dark:initial}}.scheme-written{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}.written{color:var(--webpack-light,#eee)var(--webpack-dark,#111)}.scheme-light-dark{color:red}.authored{color-scheme:light dark;--webpack-light:red;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){.authored{--webpack-light:;--webpack-dark:initial}}.shouted{color:var(--webpack-light,#abc)var(--webpack-dark,#123)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
/* The lowering writes a pair of custom properties and a rule defaulting them.
   Its own output has to be what a second pass would write. */
.a { color: light-dark(#fff, #000) }

/* A block that states the scheme carries the toggle instead. */
:root { color-scheme: light dark; --own: 1 }

/* One that already carries the pair is one a lowering pass wrote, so nothing
   is added to it a second time. */
.scheme-written { color-scheme: light dark; --webpack-light: initial; --webpack-dark: }
.written { color: light-dark(#eee, #111) }

/* The name holds the same text the function does, and turns nothing on. */
.scheme-light-dark { color: red }

/* A name the author chose, not the pair this writes — the toggle still goes in. */
.authored { color-scheme: light dark; --webpack-light: red }

/* The call, spelled as the spec allows: a function name is case-insensitive. */
.shouted { color: LIGHT-DARK(#abc, #123) }

```
