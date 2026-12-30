## tokenizes: tokens

```
comment[0,226|2,224|0,2]/* whitespace[226,227] delim[227,228] ident[228,229] whitespace[229,230] left-curly-bracket[230,231] whitespace[231,232] ident[232,247] colon[247,248] whitespace[248,249] ident[249,258] semicolon[258,259] whitespace[259,260] ident[260,275] colon[275,276] whitespace[276,277] ident[277,286] whitespace[286,287] ident[287,293] whitespace[293,294] right-curly-bracket[294,295] whitespace[295,296] delim[296,297] ident[297,298] whitespace[298,299] left-curly-bracket[299,300] whitespace[300,301] ident[301,316] colon[316,317] whitespace[317,318] ident[318,326] semicolon[326,327] whitespace[327,328] ident[328,343] colon[343,344] whitespace[344,345] ident[345,354] whitespace[354,355] ident[355,361] whitespace[361,362] right-curly-bracket[362,363] whitespace[363,365] comment[365,413|367,411|365,367]/* whitespace[413,414] delim[414,415] ident[415,416] whitespace[416,417] left-curly-bracket[417,418] whitespace[418,419] ident[419,434] colon[434,435] whitespace[435,436] ident[436,444] semicolon[444,445] whitespace[445,446] ident[446,461] colon[461,462] whitespace[462,463] ident[463,468] semicolon[468,469] whitespace[469,470] ident[470,485] colon[485,486] whitespace[486,487] ident[487,496] whitespace[496,497] ident[497,503] whitespace[503,504] right-curly-bracket[504,505] whitespace[505,507] comment[507,581|509,579|507,509]/* whitespace[581,582] delim[582,583] ident[583,584] whitespace[584,585] left-curly-bracket[585,586] whitespace[586,587] ident[587,602] colon[602,603] whitespace[603,604] ident[604,612] semicolon[612,613] whitespace[613,614] delim[614,615] whitespace[615,616] ident[616,617] whitespace[617,618] left-curly-bracket[618,619] whitespace[619,620] ident[620,623] colon[623,624] whitespace[624,625] number[625,626]integer whitespace[626,627] right-curly-bracket[627,628] whitespace[628,629] ident[629,644] colon[644,645] whitespace[645,646] ident[646,655] whitespace[655,656] ident[656,662] whitespace[662,663] right-curly-bracket[663,664] whitespace[664,666] comment[666,721|668,719|666,668]/* whitespace[721,722] delim[722,723] ident[723,724] whitespace[724,725] left-curly-bracket[725,726] whitespace[726,727] ident[727,742] colon[742,743] whitespace[743,744] ident[744,752] whitespace[752,753] delim[753,754] ident[754,763] semicolon[763,764] whitespace[764,765] ident[765,780] colon[780,781] whitespace[781,782] ident[782,791] whitespace[791,792] ident[792,798] whitespace[798,799] right-curly-bracket[799,800] whitespace[800,802] comment[802,861|804,859|802,804]/* whitespace[861,862] delim[862,863] ident[863,864] whitespace[864,865] left-curly-bracket[865,866] whitespace[866,867] ident[867,887] colon[887,888] whitespace[888,889] ident[889,898] semicolon[898,899] whitespace[899,900] ident[900,915] colon[915,916] whitespace[916,917] ident[917,926] whitespace[926,927] ident[927,933] whitespace[933,934] right-curly-bracket[934,935] whitespace[935,937] comment[937,1016|939,1014|937,939]/* whitespace[1016,1017] delim[1017,1018] ident[1018,1019] whitespace[1019,1020] left-curly-bracket[1020,1021] whitespace[1021,1022] ident[1022,1037] colon[1037,1038] whitespace[1038,1039] ident[1039,1047] semicolon[1047,1048] whitespace[1048,1049] ident[1049,1064] colon[1064,1065] whitespace[1065,1066] function[1066,1070|1066,1069] ident[1070,1073] right-parenthesis[1073,1074] whitespace[1074,1075] right-curly-bracket[1075,1076] whitespace[1076,1077] end=1077
```

## parses: tree

```
Stylesheet[226,1077]
  rules[0]: QualifiedRule[227,295] block[230,295]
    prelude[0]: Delim[227,228] value="."
    prelude[1]: Ident[228,229] value="a"
    prelude[2]: Whitespace[229,230] value=" "
    declarations[0]: Declaration[232,258] name="text-decoration" name[232,247] value[249,258]
      value: Ident[249,258] value="underline"
    declarations[1]: Declaration[260,294] name="text-decoration" name[260,275] value[277,293]
      value[0]: Ident[277,286] value="underline"
      value[1]: Whitespace[286,287] value=" "
      value[2]: Ident[287,293] value="dotted"
  rules[1]: QualifiedRule[296,363] block[299,363]
    prelude[0]: Delim[296,297] value="."
    prelude[1]: Ident[297,298] value="b"
    prelude[2]: Whitespace[298,299] value=" "
    declarations[0]: Declaration[301,326] name="text-decoration" name[301,316] value[318,326]
      value: Ident[318,326] value="overline"
    declarations[1]: Declaration[328,362] name="text-decoration" name[328,343] value[345,361]
      value[0]: Ident[345,354] value="underline"
      value[1]: Whitespace[354,355] value=" "
      value[2]: Ident[355,361] value="dotted"
  rules[2]: QualifiedRule[414,505] block[417,505]
    prelude[0]: Delim[414,415] value="."
    prelude[1]: Ident[415,416] value="c"
    prelude[2]: Whitespace[416,417] value=" "
    declarations[0]: Declaration[419,444] name="text-decoration" name[419,434] value[436,444]
      value: Ident[436,444] value="overline"
    declarations[1]: Declaration[446,468] name="text-decoration" name[446,461] value[463,468]
      value: Ident[463,468] value="blink"
    declarations[2]: Declaration[470,504] name="text-decoration" name[470,485] value[487,503]
      value[0]: Ident[487,496] value="underline"
      value[1]: Whitespace[496,497] value=" "
      value[2]: Ident[497,503] value="dotted"
  rules[3]: QualifiedRule[582,664] block[585,664]
    prelude[0]: Delim[582,583] value="."
    prelude[1]: Ident[583,584] value="d"
    prelude[2]: Whitespace[584,585] value=" "
    declarations[0]: Declaration[587,612] name="text-decoration" name[587,602] value[604,612]
      value: Ident[604,612] value="overline"
    declarations[1]: Declaration[629,663] name="text-decoration" name[629,644] value[646,662]
      value[0]: Ident[646,655] value="underline"
      value[1]: Whitespace[655,656] value=" "
      value[2]: Ident[656,662] value="dotted"
    rules: QualifiedRule[614,628] block[618,628]
      prelude[0]: Delim[614,615] value="&"
      prelude[1]: Whitespace[615,616] value=" "
      prelude[2]: Ident[616,617] value="i"
      prelude[3]: Whitespace[617,618] value=" "
      declarations: Declaration[620,627] name="top" name[620,623] value[625,626]
        value: Number[625,626] value=0 integer value[625,626]
  rules[4]: QualifiedRule[722,800] block[725,800]
    prelude[0]: Delim[722,723] value="."
    prelude[1]: Ident[723,724] value="e"
    prelude[2]: Whitespace[724,725] value=" "
    declarations[0]: Declaration[727,763] name="text-decoration" important name[727,742] value[744,752]
      value: Ident[744,752] value="overline"
    declarations[1]: Declaration[765,799] name="text-decoration" name[765,780] value[782,798]
      value[0]: Ident[782,791] value="underline"
      value[1]: Whitespace[791,792] value=" "
      value[2]: Ident[792,798] value="dotted"
  rules[5]: QualifiedRule[862,935] block[865,935]
    prelude[0]: Delim[862,863] value="."
    prelude[1]: Ident[863,864] value="f"
    prelude[2]: Whitespace[864,865] value=" "
    declarations[0]: Declaration[867,898] name="text-decoration-line" name[867,887] value[889,898]
      value: Ident[889,898] value="underline"
    declarations[1]: Declaration[900,934] name="text-decoration" name[900,915] value[917,933]
      value[0]: Ident[917,926] value="underline"
      value[1]: Whitespace[926,927] value=" "
      value[2]: Ident[927,933] value="dotted"
  rules[6]: QualifiedRule[1017,1076] block[1020,1076]
    prelude[0]: Delim[1017,1018] value="."
    prelude[1]: Ident[1018,1019] value="g"
    prelude[2]: Whitespace[1019,1020] value=" "
    declarations[0]: Declaration[1022,1047] name="text-decoration" name[1022,1037] value[1039,1047]
      value: Ident[1039,1047] value="overline"
    declarations[1]: Declaration[1049,1075] name="text-decoration" name[1049,1064] value[1066,1074]
      value: Function[1066,1074] name="var" name[1066,1069]
        value: Ident[1070,1073] value="--x"
```

## prints {"mode":"beautify"}: code

```
/* The shorthand is lowered into the line it keeps plus a longhand beside it,
   and the line every target reads — so the declaration in front of it is
   written over rather than read as the fallback its spelling suggests. */
.a {
  text-decoration: underline;
  text-decoration: underline dotted;
}
.b {
  text-decoration: overline;
  text-decoration: underline dotted;
}

/* Every earlier one goes, not just the last. */
.c {
  text-decoration: overline;
  text-decoration: blink;
  text-decoration: underline dotted;
}

/* A rule written between them parts nothing the later one writes over. */
.d {
  text-decoration: overline;
  & i {
    top: 0;
  }
  text-decoration: underline dotted;
}

/* `!important` wins the tie wherever both are read. */
.e {
  text-decoration: overline !important;
  text-decoration: underline dotted;
}

/* A longhand is not the property the shorthand repeats. */
.f {
  text-decoration-line: underline;
  text-decoration: underline dotted;
}

/* A substitution parses wherever `var()` is read, leaving the earlier dead. */
.g {
  text-decoration: overline;
  text-decoration: var(--x);
}

```

## prints {"mode":"minify"}: code

```
.a{text-decoration:underline;text-decoration:underline dotted}.b{text-decoration:overline;text-decoration:underline dotted}.c{text-decoration:overline;text-decoration:blink;text-decoration:underline dotted}.d{text-decoration:overline;& i{top:0}text-decoration:underline dotted}.e{text-decoration:overline!important;text-decoration:underline dotted}.f{text-decoration-line:underline;text-decoration:underline dotted}.g{text-decoration:overline;text-decoration:var(--x)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
.a,.b,.c{text-decoration:underline;text-decoration-style:dotted}.d i{top:0}.d{text-decoration:underline;text-decoration-style:dotted}.e{text-decoration:overline!important;text-decoration:underline;text-decoration-style:dotted}.f{text-decoration-line:underline;text-decoration:underline;text-decoration-style:dotted}.g{text-decoration:var(--x)}
```

## prints {"mode":"copy"}: code

```
/* The shorthand is lowered into the line it keeps plus a longhand beside it,
   and the line every target reads — so the declaration in front of it is
   written over rather than read as the fallback its spelling suggests. */
.a { text-decoration: underline; text-decoration: underline dotted }
.b { text-decoration: overline; text-decoration: underline dotted }

/* Every earlier one goes, not just the last. */
.c { text-decoration: overline; text-decoration: blink; text-decoration: underline dotted }

/* A rule written between them parts nothing the later one writes over. */
.d { text-decoration: overline; & i { top: 0 } text-decoration: underline dotted }

/* `!important` wins the tie wherever both are read. */
.e { text-decoration: overline !important; text-decoration: underline dotted }

/* A longhand is not the property the shorthand repeats. */
.f { text-decoration-line: underline; text-decoration: underline dotted }

/* A substitution parses wherever `var()` is read, leaving the earlier dead. */
.g { text-decoration: overline; text-decoration: var(--x) }

```
