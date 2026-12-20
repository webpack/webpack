## tokenizes: tokens

```
comment[0,211|2,209|0,2]/* whitespace[211,212] delim[212,213] ident[213,214] whitespace[214,215] left-curly-bracket[215,216] whitespace[216,217] delim[217,218] whitespace[218,219] delim[219,220] ident[220,225] whitespace[225,226] left-curly-bracket[226,227] whitespace[227,228] ident[228,231] colon[231,232] whitespace[232,233] number[233,234]integer whitespace[234,235] right-curly-bracket[235,236] whitespace[236,237] right-curly-bracket[237,238] whitespace[238,239] delim[239,240] ident[240,241] whitespace[241,242] left-curly-bracket[242,243] whitespace[243,244] delim[244,245] whitespace[245,246] delim[246,247] ident[247,251] whitespace[251,252] left-curly-bracket[252,253] whitespace[253,254] ident[254,257] colon[257,258] whitespace[258,259] dimension[259,262|259,260|260,262]integer whitespace[262,263] right-curly-bracket[263,264] whitespace[264,265] right-curly-bracket[265,266] whitespace[266,267] delim[267,268] ident[268,269] whitespace[269,270] left-curly-bracket[270,271] whitespace[271,272] delim[272,273] whitespace[273,274] delim[274,275] ident[275,280] whitespace[280,281] left-curly-bracket[281,282] whitespace[282,283] ident[283,286] colon[286,287] whitespace[287,288] dimension[288,291|288,289|289,291]integer whitespace[291,292] right-curly-bracket[292,293] whitespace[293,294] right-curly-bracket[294,295] whitespace[295,297] comment[297,332|299,330|297,299]/* whitespace[332,333] delim[333,334] ident[334,335] whitespace[335,336] left-curly-bracket[336,337] whitespace[337,340] delim[340,341] whitespace[341,344] delim[344,345] ident[345,350] whitespace[350,351] left-curly-bracket[351,352] whitespace[352,353] ident[353,356] colon[356,357] whitespace[357,358] dimension[358,361|358,359|359,361]integer whitespace[361,362] right-curly-bracket[362,363] whitespace[363,364] right-curly-bracket[364,365] whitespace[365,367] comment[367,434|369,432|367,369]/* whitespace[434,435] delim[435,436] ident[436,437] whitespace[437,438] left-curly-bracket[438,439] whitespace[439,440] delim[440,441] delim[441,442] whitespace[442,443] delim[443,444] ident[444,447] whitespace[447,448] left-curly-bracket[448,449] whitespace[449,450] ident[450,453] colon[453,454] whitespace[454,455] dimension[455,458|455,456|456,458]integer whitespace[458,459] right-curly-bracket[459,460] whitespace[460,461] right-curly-bracket[461,462] whitespace[462,464] comment[464,518|466,516|464,466]/* whitespace[518,519] delim[519,520] ident[520,521] whitespace[521,522] left-curly-bracket[522,523] whitespace[523,524] delim[524,525] ident[525,531] whitespace[531,532] left-curly-bracket[532,533] whitespace[533,534] ident[534,537] colon[537,538] whitespace[538,539] dimension[539,542|539,540|540,542]integer whitespace[542,543] right-curly-bracket[543,544] whitespace[544,545] right-curly-bracket[545,546] whitespace[546,548] comment[548,614|550,612|548,550]/* whitespace[614,615] delim[615,616] ident[616,617] comma[617,618] whitespace[618,619] delim[619,620] ident[620,621] whitespace[621,622] left-curly-bracket[622,623] whitespace[623,624] delim[624,625] whitespace[625,626] delim[626,627] ident[627,632] whitespace[632,633] left-curly-bracket[633,634] whitespace[634,635] ident[635,638] colon[638,639] whitespace[639,640] dimension[640,643|640,641|641,643]integer whitespace[643,644] right-curly-bracket[644,645] whitespace[645,646] right-curly-bracket[646,647] whitespace[647,648] delim[648,649] ident[649,650] whitespace[650,651] left-curly-bracket[651,652] whitespace[652,653] delim[653,654] delim[654,655] whitespace[655,656] delim[656,657] ident[657,662] whitespace[662,663] left-curly-bracket[663,664] whitespace[664,665] ident[665,668] colon[668,669] whitespace[669,670] dimension[670,673|670,671|671,673]integer whitespace[673,674] right-curly-bracket[674,675] whitespace[675,676] right-curly-bracket[676,677] whitespace[677,679] comment[679,826|681,824|679,681]/* whitespace[826,827] delim[827,828] ident[828,829] whitespace[829,830] left-curly-bracket[830,831] whitespace[831,832] delim[832,833] whitespace[833,834] delim[834,835] ident[835,836] comma[836,837] whitespace[837,838] delim[838,839] whitespace[839,840] delim[840,841] ident[841,842] comma[842,843] whitespace[843,844] delim[844,845] ident[845,846] whitespace[846,847] left-curly-bracket[847,848] whitespace[848,849] ident[849,853] colon[853,854] whitespace[854,855] number[855,856]integer whitespace[856,857] right-curly-bracket[857,858] whitespace[858,859] right-curly-bracket[859,860] whitespace[860,861] end=861
```

## parses: tree

```
Stylesheet[211,861]
  rules[0]: QualifiedRule[212,238] block[215,238]
    prelude[0]: Delim[212,213] value="."
    prelude[1]: Ident[213,214] value="a"
    prelude[2]: Whitespace[214,215] value=" "
    rules: QualifiedRule[217,236] block[226,236]
      prelude[0]: Delim[217,218] value=">"
      prelude[1]: Whitespace[218,219] value=" "
      prelude[2]: Delim[219,220] value="."
      prelude[3]: Ident[220,225] value="child"
      prelude[4]: Whitespace[225,226] value=" "
      declarations: Declaration[228,235] name="top" name[228,231] value[233,234]
        value: Number[233,234] value=0 integer value[233,234]
  rules[1]: QualifiedRule[239,266] block[242,266]
    prelude[0]: Delim[239,240] value="."
    prelude[1]: Ident[240,241] value="b"
    prelude[2]: Whitespace[241,242] value=" "
    rules: QualifiedRule[244,264] block[252,264]
      prelude[0]: Delim[244,245] value="+"
      prelude[1]: Whitespace[245,246] value=" "
      prelude[2]: Delim[246,247] value="."
      prelude[3]: Ident[247,251] value="next"
      prelude[4]: Whitespace[251,252] value=" "
      declarations: Declaration[254,263] name="top" name[254,257] value[259,262]
        value: Dimension[259,262] name="px" value=1 integer name[260,262] value[259,260]
  rules[2]: QualifiedRule[267,295] block[270,295]
    prelude[0]: Delim[267,268] value="."
    prelude[1]: Ident[268,269] value="c"
    prelude[2]: Whitespace[269,270] value=" "
    rules: QualifiedRule[272,293] block[281,293]
      prelude[0]: Delim[272,273] value="~"
      prelude[1]: Whitespace[273,274] value=" "
      prelude[2]: Delim[274,275] value="."
      prelude[3]: Ident[275,280] value="later"
      prelude[4]: Whitespace[280,281] value=" "
      declarations: Declaration[283,292] name="top" name[283,286] value[288,291]
        value: Dimension[288,291] name="px" value=2 integer name[289,291] value[288,289]
  rules[3]: QualifiedRule[333,365] block[336,365]
    prelude[0]: Delim[333,334] value="."
    prelude[1]: Ident[334,335] value="d"
    prelude[2]: Whitespace[335,336] value=" "
    rules: QualifiedRule[340,363] block[351,363]
      prelude[0]: Delim[340,341] value=">"
      prelude[1]: Whitespace[341,344] value="   "
      prelude[2]: Delim[344,345] value="."
      prelude[3]: Ident[345,350] value="child"
      prelude[4]: Whitespace[350,351] value=" "
      declarations: Declaration[353,362] name="top" name[353,356] value[358,361]
        value: Dimension[358,361] name="px" value=3 integer name[359,361] value[358,359]
  rules[4]: QualifiedRule[435,462] block[438,462]
    prelude[0]: Delim[435,436] value="."
    prelude[1]: Ident[436,437] value="e"
    prelude[2]: Whitespace[437,438] value=" "
    rules: QualifiedRule[440,460] block[448,460]
      prelude[0]: Delim[440,441] value="|"
      prelude[1]: Delim[441,442] value="|"
      prelude[2]: Whitespace[442,443] value=" "
      prelude[3]: Delim[443,444] value="."
      prelude[4]: Ident[444,447] value="col"
      prelude[5]: Whitespace[447,448] value=" "
      declarations: Declaration[450,459] name="top" name[450,453] value[455,458]
        value: Dimension[455,458] name="px" value=4 integer name[456,458] value[455,456]
  rules[5]: QualifiedRule[519,546] block[522,546]
    prelude[0]: Delim[519,520] value="."
    prelude[1]: Ident[520,521] value="f"
    prelude[2]: Whitespace[521,522] value=" "
    rules: QualifiedRule[524,544] block[532,544]
      prelude[0]: Delim[524,525] value="."
      prelude[1]: Ident[525,531] value="inside"
      prelude[2]: Whitespace[531,532] value=" "
      declarations: Declaration[534,543] name="top" name[534,537] value[539,542]
        value: Dimension[539,542] name="px" value=5 integer name[540,542] value[539,540]
  rules[6]: QualifiedRule[615,647] block[622,647]
    prelude[0]: Delim[615,616] value="."
    prelude[1]: Ident[616,617] value="g"
    prelude[2]: Comma[617,618] value=","
    prelude[3]: Whitespace[618,619] value=" "
    prelude[4]: Delim[619,620] value="."
    prelude[5]: Ident[620,621] value="h"
    prelude[6]: Whitespace[621,622] value=" "
    rules: QualifiedRule[624,645] block[633,645]
      prelude[0]: Delim[624,625] value=">"
      prelude[1]: Whitespace[625,626] value=" "
      prelude[2]: Delim[626,627] value="."
      prelude[3]: Ident[627,632] value="child"
      prelude[4]: Whitespace[632,633] value=" "
      declarations: Declaration[635,644] name="top" name[635,638] value[640,643]
        value: Dimension[640,643] name="px" value=6 integer name[641,643] value[640,641]
  rules[7]: QualifiedRule[648,677] block[651,677]
    prelude[0]: Delim[648,649] value="."
    prelude[1]: Ident[649,650] value="i"
    prelude[2]: Whitespace[650,651] value=" "
    rules: QualifiedRule[653,675] block[663,675]
      prelude[0]: Delim[653,654] value="&"
      prelude[1]: Delim[654,655] value=">"
      prelude[2]: Whitespace[655,656] value=" "
      prelude[3]: Delim[656,657] value="."
      prelude[4]: Ident[657,662] value="child"
      prelude[5]: Whitespace[662,663] value=" "
      declarations: Declaration[665,674] name="top" name[665,668] value[670,673]
        value: Dimension[670,673] name="px" value=7 integer name[671,673] value[670,671]
  rules[8]: QualifiedRule[827,860] block[830,860]
    prelude[0]: Delim[827,828] value="."
    prelude[1]: Ident[828,829] value="j"
    prelude[2]: Whitespace[829,830] value=" "
    rules: QualifiedRule[832,858] block[847,858]
      prelude[0]: Delim[832,833] value=">"
      prelude[1]: Whitespace[833,834] value=" "
      prelude[2]: Delim[834,835] value="."
      prelude[3]: Ident[835,836] value="x"
      prelude[4]: Comma[836,837] value=","
      prelude[5]: Whitespace[837,838] value=" "
      prelude[6]: Delim[838,839] value="+"
      prelude[7]: Whitespace[839,840] value=" "
      prelude[8]: Delim[840,841] value="."
      prelude[9]: Ident[841,842] value="y"
      prelude[10]: Comma[842,843] value=","
      prelude[11]: Whitespace[843,844] value=" "
      prelude[12]: Delim[844,845] value="."
      prelude[13]: Ident[845,846] value="z"
      prelude[14]: Whitespace[846,847] value=" "
      declarations: Declaration[849,857] name="left" name[849,853] value[855,856]
        value: Number[855,856] value=0 integer value[855,856]
```

## prints {"mode":"beautify"}: code

```
/* A nested selector opening on a combinator is parted from its parent by that
   combinator, and the printer writes those tight — so writing a space in front
   of one leaves a space a second pass takes off. */
.a {
  > .child {
    top: 0;
  }
}
.b {
  + .next {
    top: 1px;
  }
}
.c {
  ~ .later {
    top: 2px;
  }
}

/* However the source spaced it. */
.d {
  > .child {
    top: 3px;
  }
}

/* `||` is not one the printer writes tight, so neither is this. */
.e {
  || .col {
    top: 4px;
  }
}

/* A descendant is written with the space it means. */
.f {
  .inside {
    top: 5px;
  }
}

/* A parent written as a list, and a selector naming it itself. */
.g,
.h {
  > .child {
    top: 6px;
  }
}
.i {
  & > .child {
    top: 7px;
  }
}

/* The list was canonical as the nested rule spelled it; writing the parent in
   front of each selector is what decides the order they read in. */
.j {
  > .x,
  + .y,
  .z {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{>.child{top:0}}.b{+.next{top:1px}}.c{~.later{top:2px}}.d{>.child{top:3px}}.e{|| .col{top:4px}}.f{.inside{top:5px}}.g,.h{>.child{top:6px}}.i{&>.child{top:7px}}.j{+.y,.z,>.x{left:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a>.child{top:0}.b+.next{top:1px}.c~.later{top:2px}.d>.child{top:3px}.e || .col{top:4px}.f .inside{top:5px}:is(.g,.h)>.child{top:6px}.i>.child{top:7px}.j .z,.j+.y,.j>.x{left:0}
```

## prints {"mode":"copy"}: code

```
/* A nested selector opening on a combinator is parted from its parent by that
   combinator, and the printer writes those tight — so writing a space in front
   of one leaves a space a second pass takes off. */
.a { > .child { top: 0 } }
.b { + .next { top: 1px } }
.c { ~ .later { top: 2px } }

/* However the source spaced it. */
.d {   >   .child { top: 3px } }

/* `||` is not one the printer writes tight, so neither is this. */
.e { || .col { top: 4px } }

/* A descendant is written with the space it means. */
.f { .inside { top: 5px } }

/* A parent written as a list, and a selector naming it itself. */
.g, .h { > .child { top: 6px } }
.i { &> .child { top: 7px } }

/* The list was canonical as the nested rule spelled it; writing the parent in
   front of each selector is what decides the order they read in. */
.j { > .x, + .y, .z { left: 0 } }

```
