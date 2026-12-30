## tokenizes: tokens

```
comment[0,84|2,82|0,2]/* whitespace[84,85] delim[85,86] ident[86,102] whitespace[102,103] left-curly-bracket[103,104] whitespace[104,105] ident[105,108] colon[108,109] whitespace[109,110] ident[110,113] delim[113,114] ident[114,123] semicolon[123,124] whitespace[124,125] ident[125,128] colon[128,129] whitespace[129,130] ident[130,141] semicolon[141,142] whitespace[142,143] ident[143,148] colon[148,149] whitespace[149,150] ident[150,153] semicolon[153,154] whitespace[154,155] ident[155,160] colon[160,161] whitespace[161,162] ident[162,165] whitespace[165,166] right-curly-bracket[166,167] whitespace[167,168] delim[168,169] ident[169,182] whitespace[182,183] left-curly-bracket[183,184] whitespace[184,185] ident[185,200] colon[200,201] whitespace[201,202] ident[202,211] semicolon[211,212] whitespace[212,213] ident[213,216] colon[216,217] whitespace[217,218] ident[218,225] semicolon[225,226] whitespace[226,227] ident[227,247] colon[247,248] whitespace[248,249] ident[249,257] semicolon[257,258] whitespace[258,259] ident[259,264] colon[264,265] whitespace[265,266] ident[266,269] semicolon[269,270] whitespace[270,271] ident[271,276] colon[276,277] whitespace[277,278] ident[278,281] whitespace[281,282] right-curly-bracket[282,283] whitespace[283,284] delim[284,285] ident[285,293] whitespace[293,294] left-curly-bracket[294,295] whitespace[295,296] ident[296,306] colon[306,307] whitespace[307,308] ident[308,314] whitespace[314,315] right-curly-bracket[315,316] whitespace[316,317] delim[317,318] ident[318,326] whitespace[326,327] left-curly-bracket[327,328] whitespace[328,329] ident[329,339] colon[339,340] whitespace[340,341] ident[341,345] whitespace[345,346] right-curly-bracket[346,347] whitespace[347,348] delim[348,349] ident[349,354] whitespace[354,355] left-curly-bracket[355,356] whitespace[356,357] ident[357,368] colon[368,369] whitespace[369,370] ident[370,377] whitespace[377,378] right-curly-bracket[378,379] whitespace[379,380] delim[380,381] ident[381,386] whitespace[386,387] left-curly-bracket[387,388] whitespace[388,389] ident[389,400] colon[400,401] whitespace[401,402] ident[402,409] whitespace[409,410] right-curly-bracket[410,411] whitespace[411,412] delim[412,413] ident[413,428] whitespace[428,429] left-curly-bracket[429,430] whitespace[430,431] ident[431,443] colon[443,444] whitespace[444,445] ident[445,452] whitespace[452,453] right-curly-bracket[453,454] whitespace[454,455] delim[455,456] ident[456,471] whitespace[471,472] left-curly-bracket[472,473] whitespace[473,474] ident[474,486] colon[486,487] whitespace[487,488] ident[488,497] whitespace[497,498] right-curly-bracket[498,499] whitespace[499,500] delim[500,501] ident[501,519] whitespace[519,520] left-curly-bracket[520,521] whitespace[521,522] ident[522,533] colon[533,534] whitespace[534,535] ident[535,544] comma[544,545] whitespace[545,546] string[546,564|547,563] whitespace[564,565] right-curly-bracket[565,566] whitespace[566,567] delim[567,568] ident[568,587] whitespace[587,588] left-curly-bracket[588,589] whitespace[589,590] ident[590,593] colon[593,594] whitespace[594,595] ident[595,598] delim[598,599] ident[599,608] semicolon[608,609] whitespace[609,610] ident[610,613] colon[613,614] whitespace[614,615] delim[615,616] ident[616,626] semicolon[626,627] whitespace[627,628] ident[628,633] colon[633,634] whitespace[634,635] ident[635,638] semicolon[638,639] whitespace[639,640] ident[640,645] colon[645,646] whitespace[646,647] ident[647,650] whitespace[650,651] right-curly-bracket[651,652] whitespace[652,653] delim[653,654] ident[654,672] whitespace[672,673] left-curly-bracket[673,674] whitespace[674,675] ident[675,688] colon[688,689] whitespace[689,690] ident[690,693] whitespace[693,694] right-curly-bracket[694,695] whitespace[695,696] delim[696,697] ident[697,715] whitespace[715,716] left-curly-bracket[716,717] whitespace[717,718] ident[718,733] colon[733,734] whitespace[734,735] ident[735,747] whitespace[747,748] right-curly-bracket[748,749] whitespace[749,750] end=750
```

## parses: tree

```
Stylesheet[84,750]
  rules[0]: QualifiedRule[85,167] block[103,167]
    prelude[0]: Delim[85,86] value="."
    prelude[1]: Ident[86,102] value="escaped-priority"
    prelude[2]: Whitespace[102,103] value=" "
    declarations[0]: Declaration[105,123] name="--x" important name[105,108] value[110,113]
      value: Ident[110,113] value="red"
    declarations[1]: Declaration[125,141] name="--x" name[125,128] value[130,141]
      value: Ident[130,141] value="!important"
    declarations[2]: Declaration[143,153] name="color" name[143,148] value[150,153]
      value: Ident[150,153] value="red"
    declarations[3]: Declaration[155,166] name="color" name[155,160] value[162,165]
      value: Ident[162,165] value="red"
  rules[1]: QualifiedRule[168,283] block[183,283]
    prelude[0]: Delim[168,169] value="."
    prelude[1]: Ident[169,182] value="reset-between"
    prelude[2]: Whitespace[182,183] value=" "
    declarations[0]: Declaration[185,211] name="text-decoration" name[185,200] value[202,211]
      value: Ident[202,211] value="underline"
    declarations[1]: Declaration[213,225] name="all" name[213,216] value[218,225]
      value: Ident[218,225] value="initial"
    declarations[2]: Declaration[227,257] name="text-decoration-line" name[227,247] value[249,257]
      value: Ident[249,257] value="overline"
    declarations[3]: Declaration[259,269] name="color" name[259,264] value[266,269]
      value: Ident[266,269] value="red"
    declarations[4]: Declaration[271,282] name="color" name[271,276] value[278,281]
      value: Ident[278,281] value="red"
  rules[2]: QualifiedRule[284,316] block[294,316]
    prelude[0]: Delim[284,285] value="."
    prelude[1]: Ident[285,293] value="overflow"
    prelude[2]: Whitespace[293,294] value=" "
    declarations: Declaration[296,315] name="overflow-y" name[296,306] value[308,314]
      value: Ident[308,314] value="hidden"
  rules[3]: QualifiedRule[317,347] block[327,347]
    prelude[0]: Delim[317,318] value="."
    prelude[1]: Ident[318,326] value="overflow"
    prelude[2]: Whitespace[326,327] value=" "
    declarations: Declaration[329,346] name="overflow-x" name[329,339] value[341,345]
      value: Ident[341,345] value="clip"
  rules[4]: QualifiedRule[348,379] block[355,379]
    prelude[0]: Delim[348,349] value="."
    prelude[1]: Ident[349,354] value="place"
    prelude[2]: Whitespace[354,355] value=" "
    declarations: Declaration[357,378] name="place-items" name[357,368] value[370,377]
      value: Ident[370,377] value="initial"
  rules[5]: QualifiedRule[380,411] block[387,411]
    prelude[0]: Delim[380,381] value="."
    prelude[1]: Ident[381,386] value="align"
    prelude[2]: Whitespace[386,387] value=" "
    declarations: Declaration[389,410] name="align-items" name[389,400] value[402,409]
      value: Ident[402,409] value="initial"
  rules[6]: QualifiedRule[412,454] block[429,454]
    prelude[0]: Delim[412,413] value="."
    prelude[1]: Ident[413,428] value="stretch-initial"
    prelude[2]: Whitespace[428,429] value=" "
    declarations: Declaration[431,453] name="font-stretch" name[431,443] value[445,452]
      value: Ident[445,452] value="initial"
  rules[7]: QualifiedRule[455,499] block[472,499]
    prelude[0]: Delim[455,456] value="."
    prelude[1]: Ident[456,471] value="stretch-keyword"
    prelude[2]: Whitespace[471,472] value=" "
    declarations: Declaration[474,498] name="font-stretch" name[474,486] value[488,497]
      value: Ident[488,497] value="condensed"
  rules[8]: QualifiedRule[500,566] block[520,566]
    prelude[0]: Delim[500,501] value="."
    prelude[1]: Ident[501,519] value="family-named-alike"
    prelude[2]: Whitespace[519,520] value=" "
    declarations: Declaration[522,565] name="font-family" name[522,533] value[535,564]
      value[0]: Ident[535,544] value="system-ui"
      value[1]: Comma[544,545] value=","
      value[2]: Whitespace[545,546] value=" "
      value[3]: String[546,564] value="foo-apple-system" value[547,563]
  rules[9]: QualifiedRule[567,652] block[588,652]
    prelude[0]: Delim[567,568] value="."
    prelude[1]: Ident[568,587] value="wide-space-priority"
    prelude[2]: Whitespace[587,588] value=" "
    declarations[0]: Declaration[590,608] name="--x" important name[590,593] value[595,598]
      value: Ident[595,598] value="red"
    declarations[1]: Declaration[610,626] name="--x" name[610,613] value[615,626]
      value[0]: Delim[615,616] value="!"
      value[1]: Ident[616,626] value=" important"
    declarations[2]: Declaration[628,638] name="color" name[628,633] value[635,638]
      value: Ident[635,638] value="red"
    declarations[3]: Declaration[640,651] name="color" name[640,645] value[647,650]
      value: Ident[647,650] value="red"
  rules[10]: QualifiedRule[653,695] block[673,695]
    prelude[0]: Delim[653,654] value="."
    prelude[1]: Ident[654,672] value="unread-by-one-each"
    prelude[2]: Whitespace[672,673] value=" "
    declarations: Declaration[675,694] name="align-content" name[675,688] value[690,693]
      value: Ident[690,693] value="end"
  rules[11]: QualifiedRule[696,749] block[716,749]
    prelude[0]: Delim[696,697] value="."
    prelude[1]: Ident[697,715] value="unread-by-one-each"
    prelude[2]: Whitespace[715,716] value=" "
    declarations: Declaration[718,748] name="justify-content" name[718,733] value[735,747]
      value: Ident[735,747] value="space-evenly"
```

## prints {"mode":"beautify"}: code

```
/* A declaration the target drops alone stays alone, and one it resets stays put. */
.escaped-priority {
  --x: red !important;
  --x: \!important;
  color: red;
  color: red;
}
.reset-between {
  text-decoration: underline;
  all: initial;
  text-decoration-line: overline;
  color: red;
  color: red;
}
.overflow {
  overflow-y: hidden;
}
.overflow {
  overflow-x: clip;
}
.place {
  place-items: initial;
}
.align {
  align-items: initial;
}
.stretch-initial {
  font-stretch: initial;
}
.stretch-keyword {
  font-stretch: condensed;
}
.family-named-alike {
  font-family: system-ui, "foo-apple-system";
}
.wide-space-priority {
  --x: red !important;
  --x: ! important;
  color: red;
  color: red;
}
.unread-by-one-each {
  align-content: end;
}
.unread-by-one-each {
  justify-content: space-evenly;
}

```

## prints {"mode":"minify"}: code

```
.escaped-priority{--x:red!important;--x:\!important;color:red}.reset-between{text-decoration:underline;all:initial;text-decoration-line:overline;color:red}.overflow{overflow:clip hidden}.place{place-items:initial}.align{align-items:normal}.stretch-initial{font-stretch:100%}.stretch-keyword{font-stretch:75%}.family-named-alike{font-family:system-ui,foo-apple-system}.wide-space-priority{--x:red!important;--x:! important;color:red}.unread-by-one-each{place-content:end space-evenly}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
.escaped-priority{--x:red!important;--x:\!important;color:red}.reset-between{text-decoration:underline;all:initial;text-decoration-line:overline;color:red}.overflow{overflow-y:hidden;overflow-x:clip}.place{place-items:initial}.align{align-items:normal}.stretch-initial{font-stretch:100%}.stretch-keyword{font-stretch:75%}.family-named-alike{font-family:system-ui,foo-apple-system}.wide-space-priority{--x:red!important;--x:! important;color:red}.unread-by-one-each{align-content:end;justify-content:space-evenly}
```

## prints {"mode":"minify","environment":{"browsers":["edge 17"]}}: code

```
.escaped-priority{--x:red!important;--x:\!important;color:red}.reset-between{text-decoration:underline;all:initial;text-decoration-line:overline;color:red}.overflow{overflow-y:hidden;overflow-x:clip}.place{align-items:initial;justify-items:initial}.align{align-items:initial}.stretch-initial{font-stretch:normal}.stretch-keyword{font-stretch:condensed}.family-named-alike{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue,foo-apple-system}.wide-space-priority{--x:red!important;--x:! important;color:red}.unread-by-one-each{align-content:end;justify-content:space-evenly}
```

## prints {"mode":"copy"}: code

```
/* A declaration the target drops alone stays alone, and one it resets stays put. */
.escaped-priority { --x: red!important; --x: \!important; color: red; color: red }
.reset-between { text-decoration: underline; all: initial; text-decoration-line: overline; color: red; color: red }
.overflow { overflow-y: hidden }
.overflow { overflow-x: clip }
.place { place-items: initial }
.align { align-items: initial }
.stretch-initial { font-stretch: initial }
.stretch-keyword { font-stretch: condensed }
.family-named-alike { font-family: system-ui, "foo-apple-system" }
.wide-space-priority { --x: red!important; --x: ! important; color: red; color: red }
.unread-by-one-each { align-content: end }
.unread-by-one-each { justify-content: space-evenly }

```

## prints {"mode":"minify","environment":{"browsers":["chrome 60","firefox 45"]}}: code

```
.escaped-priority{--x:red!important;--x:\!important;color:red}.reset-between{text-decoration:underline;all:initial;text-decoration-line:overline;color:red}.overflow{overflow-y:hidden;overflow-x:-moz-hidden-unscrollable;overflow-x:clip}.place{place-items:initial}.align{align-items:normal}.stretch-initial{font-stretch:normal}.stretch-keyword{font-stretch:condensed}.family-named-alike{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue,foo-apple-system}.wide-space-priority{--x:red!important;--x:! important;color:red}.unread-by-one-each{align-content:end;justify-content:space-evenly}
```
