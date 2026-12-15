## tokenizes: tokens

```
comment[0,124|2,122|0,2]/* whitespace[124,125] delim[125,126] ident[126,127] whitespace[127,128] left-curly-bracket[128,129] whitespace[129,130] ident[130,143] colon[143,144] whitespace[144,145] ident[145,152] whitespace[152,153] right-curly-bracket[153,154] whitespace[154,155] delim[155,156] ident[156,157] whitespace[157,158] left-curly-bracket[158,159] whitespace[159,160] ident[160,182] colon[182,183] whitespace[183,184] ident[184,191] whitespace[191,192] right-curly-bracket[192,193] whitespace[193,194] delim[194,195] ident[195,196] whitespace[196,197] left-curly-bracket[197,198] whitespace[198,199] ident[199,213] colon[213,214] whitespace[214,215] ident[215,222] whitespace[222,223] right-curly-bracket[223,224] whitespace[224,225] delim[225,226] ident[226,227] whitespace[227,228] left-curly-bracket[228,229] whitespace[229,230] ident[230,245] colon[245,246] whitespace[246,247] ident[247,254] whitespace[254,255] right-curly-bracket[255,256] whitespace[256,257] delim[257,258] ident[258,259] whitespace[259,260] left-curly-bracket[260,261] whitespace[261,262] ident[262,276] colon[276,277] whitespace[277,278] ident[278,285] whitespace[285,286] right-curly-bracket[286,287] whitespace[287,289] comment[289,500|291,498|289,291]/* whitespace[500,501] delim[501,502] ident[502,503] whitespace[503,504] left-curly-bracket[504,505] whitespace[505,506] ident[506,529] colon[529,530] whitespace[530,531] ident[531,538] whitespace[538,539] right-curly-bracket[539,540] whitespace[540,541] delim[541,542] ident[542,543] whitespace[543,544] left-curly-bracket[544,545] whitespace[545,546] ident[546,560] colon[560,561] whitespace[561,562] ident[562,569] whitespace[569,570] right-curly-bracket[570,571] whitespace[571,572] delim[572,573] ident[573,574] whitespace[574,575] left-curly-bracket[575,576] whitespace[576,577] ident[577,588] colon[588,589] whitespace[589,590] ident[590,597] whitespace[597,598] right-curly-bracket[598,599] whitespace[599,600] delim[600,601] ident[601,602] whitespace[602,603] left-curly-bracket[603,604] whitespace[604,605] ident[605,624] colon[624,625] whitespace[625,626] ident[626,633] whitespace[633,634] right-curly-bracket[634,635] whitespace[635,637] comment[637,790|639,788|637,639]/* whitespace[790,791] delim[791,792] ident[792,793] whitespace[793,794] left-curly-bracket[794,795] whitespace[795,796] ident[796,804] colon[804,805] whitespace[805,806] ident[806,813] whitespace[813,814] right-curly-bracket[814,815] whitespace[815,816] delim[816,817] ident[817,818] whitespace[818,819] left-curly-bracket[819,820] whitespace[820,821] ident[821,833] colon[833,834] whitespace[834,835] ident[835,842] whitespace[842,843] right-curly-bracket[843,844] whitespace[844,845] delim[845,846] ident[846,847] whitespace[847,848] left-curly-bracket[848,849] whitespace[849,850] ident[850,861] colon[861,862] whitespace[862,863] ident[863,870] whitespace[870,871] right-curly-bracket[871,872] whitespace[872,873] end=873
```

## parses: tree

```
Stylesheet[124,873]
  rules[0]: QualifiedRule[125,154] block[128,154]
    prelude[0]: Delim[125,126] value="."
    prelude[1]: Ident[126,127] value="a"
    prelude[2]: Whitespace[127,128] value=" "
    declarations: Declaration[130,153] name="outline-color" name[130,143] value[145,152]
      value: Ident[145,152] value="initial"
  rules[1]: QualifiedRule[155,193] block[158,193]
    prelude[0]: Delim[155,156] value="."
    prelude[1]: Ident[156,157] value="b"
    prelude[2]: Whitespace[157,158] value=" "
    declarations: Declaration[160,192] name="text-emphasis-position" name[160,182] value[184,191]
      value: Ident[184,191] value="initial"
  rules[2]: QualifiedRule[194,224] block[197,224]
    prelude[0]: Delim[194,195] value="."
    prelude[1]: Ident[195,196] value="c"
    prelude[2]: Whitespace[196,197] value=" "
    declarations: Declaration[199,223] name="overflow-block" name[199,213] value[215,222]
      value: Ident[215,222] value="initial"
  rules[3]: QualifiedRule[225,256] block[228,256]
    prelude[0]: Delim[225,226] value="."
    prelude[1]: Ident[226,227] value="d"
    prelude[2]: Whitespace[227,228] value=" "
    declarations: Declaration[230,255] name="overflow-inline" name[230,245] value[247,254]
      value: Ident[247,254] value="initial"
  rules[4]: QualifiedRule[257,287] block[260,287]
    prelude[0]: Delim[257,258] value="."
    prelude[1]: Ident[258,259] value="e"
    prelude[2]: Whitespace[259,260] value=" "
    declarations: Declaration[262,286] name="text-autospace" name[262,276] value[278,285]
      value: Ident[278,285] value="initial"
  rules[5]: QualifiedRule[501,540] block[504,540]
    prelude[0]: Delim[501,502] value="."
    prelude[1]: Ident[502,503] value="i"
    prelude[2]: Whitespace[503,504] value=" "
    declarations: Declaration[506,539] name="font-synthesis-position" name[506,529] value[531,538]
      value: Ident[531,538] value="initial"
  rules[6]: QualifiedRule[541,571] block[544,571]
    prelude[0]: Delim[541,542] value="."
    prelude[1]: Ident[542,543] value="j"
    prelude[2]: Whitespace[543,544] value=" "
    declarations: Declaration[546,570] name="grid-auto-flow" name[546,560] value[562,569]
      value: Ident[562,569] value="initial"
  rules[7]: QualifiedRule[572,599] block[575,599]
    prelude[0]: Delim[572,573] value="."
    prelude[1]: Ident[573,574] value="k"
    prelude[2]: Whitespace[574,575] value=" "
    declarations: Declaration[577,598] name="user-select" name[577,588] value[590,597]
      value: Ident[590,597] value="initial"
  rules[8]: QualifiedRule[600,635] block[603,635]
    prelude[0]: Delim[600,601] value="."
    prelude[1]: Ident[601,602] value="l"
    prelude[2]: Whitespace[602,603] value=" "
    declarations: Declaration[605,634] name="-webkit-user-select" name[605,624] value[626,633]
      value: Ident[626,633] value="initial"
  rules[9]: QualifiedRule[791,815] block[794,815]
    prelude[0]: Delim[791,792] value="."
    prelude[1]: Ident[792,793] value="f"
    prelude[2]: Whitespace[793,794] value=" "
    declarations: Declaration[796,814] name="text-fit" name[796,804] value[806,813]
      value: Ident[806,813] value="initial"
  rules[10]: QualifiedRule[816,844] block[819,844]
    prelude[0]: Delim[816,817] value="."
    prelude[1]: Ident[817,818] value="g"
    prelude[2]: Whitespace[818,819] value=" "
    declarations: Declaration[821,843] name="caption-side" name[821,833] value[835,842]
      value: Ident[835,842] value="initial"
  rules[11]: QualifiedRule[845,872] block[848,872]
    prelude[0]: Delim[845,846] value="."
    prelude[1]: Ident[846,847] value="h"
    prelude[2]: Whitespace[847,848] value=" "
    declarations: Declaration[850,871] name="empty-cells" name[850,861] value[863,870]
      value: Ident[863,870] value="initial"
```

## prints {"mode":"beautify"}: code

```
/* Each spells an initial the spec gives and an engine reads apart from
   `initial`, so the keyword is not written back. */
.a {
  outline-color: initial;
}
.b {
  text-emphasis-position: initial;
}
.c {
  overflow-block: initial;
}
.d {
  overflow-inline: initial;
}
.e {
  text-autospace: initial;
}

/* The same, found once Gecko and WebKit were asked as well — each is a
   property the other two do not implement. The prefixed spelling rides on the
   standard one, which is where the value rules are read. */
.i {
  font-synthesis-position: initial;
}
.j {
  grid-auto-flow: initial;
}
.k {
  user-select: initial;
}
.l {
  -webkit-user-select: initial;
}

/* A property whose keyword the engine does read as `initial` still takes it.
   Both are ones this engine implements, so the comparison can see them. */
.f {
  text-fit: initial;
}
.g {
  caption-side: initial;
}
.h {
  empty-cells: initial;
}

```

## prints {"mode":"minify"}: code

```
.a{outline-color:initial}.b{text-emphasis-position:initial}.c{overflow-block:initial}.d{overflow-inline:initial}.e{text-autospace:initial}.i{font-synthesis-position:initial}.j{grid-auto-flow:initial}.k{user-select:initial}.l{-webkit-user-select:initial}.f{text-fit:none}.g{caption-side:top}.h{empty-cells:show}
```

## prints {"mode":"copy"}: code

```
/* Each spells an initial the spec gives and an engine reads apart from
   `initial`, so the keyword is not written back. */
.a { outline-color: initial }
.b { text-emphasis-position: initial }
.c { overflow-block: initial }
.d { overflow-inline: initial }
.e { text-autospace: initial }

/* The same, found once Gecko and WebKit were asked as well — each is a
   property the other two do not implement. The prefixed spelling rides on the
   standard one, which is where the value rules are read. */
.i { font-synthesis-position: initial }
.j { grid-auto-flow: initial }
.k { user-select: initial }
.l { -webkit-user-select: initial }

/* A property whose keyword the engine does read as `initial` still takes it.
   Both are ones this engine implements, so the comparison can see them. */
.f { text-fit: initial }
.g { caption-side: initial }
.h { empty-cells: initial }

```
