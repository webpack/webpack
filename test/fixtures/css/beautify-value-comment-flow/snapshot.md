## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,15] colon[15,16] function[16,32|16,31] ident[32,36] comma[36,37] ident[37,40] right-parenthesis[40,41] comma[41,42] whitespace[42,43] comment[43,54|45,52|43,45]/* whitespace[54,55] comment[55,67|57,65|55,57]/* whitespace[67,68] function[68,84|68,83] ident[84,89] comma[89,90] ident[90,95] right-parenthesis[95,96] semicolon[96,97] whitespace[97,98] right-curly-bracket[98,99] whitespace[99,100] delim[100,101] ident[101,107] whitespace[107,108] left-curly-bracket[108,109] whitespace[109,110] ident[110,120] colon[120,121] dimension[121,124|121,122|122,124]integer whitespace[124,125] dimension[125,128|125,126|126,128]integer whitespace[128,129] dimension[129,132|129,130|130,132]integer whitespace[132,133] ident[133,137] comma[137,138] whitespace[138,139] comment[139,198|141,196|139,141]/* whitespace[198,199] comment[199,259|201,257|199,201]/* whitespace[259,260] dimension[260,266|260,264|264,266]integer whitespace[266,267] comment[267,279|269,277|267,269]/* whitespace[279,280] dimension[280,286|280,284|284,286]integer whitespace[286,287] dimension[287,290|287,288|288,290]integer whitespace[290,291] hash[291,295|292,295]# comma[295,296] dimension[296,301|296,299|299,301]integer whitespace[301,302] dimension[302,306|302,304|304,306]integer whitespace[306,307] dimension[307,310|307,308|308,310]integer whitespace[310,311] ident[311,320] semicolon[320,321] whitespace[321,322] right-curly-bracket[322,323] whitespace[323,324] delim[324,325] ident[325,331] whitespace[331,332] left-curly-bracket[332,333] whitespace[333,334] ident[334,339] comment[339,349|341,347|339,341]/* colon[349,350] comment[350,361|352,359|350,352]/* ident[361,364] comment[364,376|366,374|364,366]/* delim[376,377] comment[377,389|379,387|377,379]/* ident[389,398] comment[398,409|400,407|398,400]/* semicolon[409,410] whitespace[410,411] ident[411,420] colon[420,421] function[421,431|421,430] comment[431,441|433,439|431,433]/* dimension[441,445|441,443|443,445]integer comment[445,455|447,453|445,447]/* right-parenthesis[455,456] semicolon[456,457] whitespace[457,458] right-curly-bracket[458,459] whitespace[459,460] at-keyword[460,470|461,470] whitespace[470,471] left-curly-bracket[471,472] whitespace[472,473] ident[473,484] colon[484,485] string[485,491|486,490] semicolon[491,492] whitespace[492,493] ident[493,496] colon[496,497] function[497,503|497,502] comment[503,513|505,511|503,505]/* string[513,519|514,518] comment[519,529|521,527|519,521]/* right-parenthesis[529,530] comma[530,531] comment[531,544|533,542|531,533]/* function[544,548|544,547] string[548,559|549,558] right-parenthesis[559,560] comment[560,570|562,568|560,562]/* semicolon[570,571] whitespace[571,572] right-curly-bracket[572,573] whitespace[573,574] delim[574,575] ident[575,581] whitespace[581,582] left-curly-bracket[582,583] whitespace[583,584] ident[584,591] colon[591,592] ident[592,593] comment[593,609|595,607|593,595]/* ident[609,610] semicolon[610,611] whitespace[611,612] ident[612,617] colon[617,618] function[618,622|618,621] ident[622,629] comma[629,630] comment[630,649|632,647|630,632]/* dimension[649,652|649,650|650,652]integer right-parenthesis[652,653] semicolon[653,654] whitespace[654,655] right-curly-bracket[655,656] whitespace[656,657] delim[657,658] ident[658,664] whitespace[664,665] left-curly-bracket[665,666] whitespace[666,667] ident[667,678] colon[678,679] ident[679,680] comment[680,697|682,695|680,682]/* ident[697,698] semicolon[698,699] whitespace[699,700] right-curly-bracket[700,701] whitespace[701,702] delim[702,703] ident[703,710] whitespace[710,711] left-curly-bracket[711,712] whitespace[712,713] ident[713,727] colon[727,728] comment[728,738|730,736|728,730]/* whitespace[738,739] ident[739,742] delim[742,743] ident[743,752] semicolon[752,753] whitespace[753,754] ident[754,765] colon[765,766] ident[766,767] whitespace[767,768] comment[768,780|770,778|768,770]/* whitespace[780,781] ident[781,784] delim[784,785] ident[785,794] semicolon[794,795] whitespace[795,796] right-curly-bracket[796,797] whitespace[797,798] end=798
```

## parses: tree

```
Stylesheet[0,798]
  rules[0]: QualifiedRule[0,99] block[3,99]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,96] name="background" name[5,15] value[16,96]
      value[0]: Function[16,41] name="linear-gradient" name[16,31]
        value[0]: Ident[32,36] value="blue"
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,40] value="red"
      value[1]: Comma[41,42] value=","
      value[2]: Whitespace[42,43] value=" "
      value[3]: Whitespace[54,55] value=" "
      value[4]: Whitespace[67,68] value=" "
      value[5]: Function[68,96] name="linear-gradient" name[68,83]
        value[0]: Ident[84,89] value="white"
        value[1]: Comma[89,90] value=","
        value[2]: Ident[90,95] value="black"
  rules[1]: QualifiedRule[100,323] block[108,323]
    prelude[0]: Delim[100,101] value="."
    prelude[1]: Ident[101,107] value="shadow"
    prelude[2]: Whitespace[107,108] value=" "
    declarations: Declaration[110,320] name="box-shadow" name[110,120] value[121,320]
      value[0]: Dimension[121,124] name="px" value=2 integer name[122,124] value[121,122]
      value[1]: Whitespace[124,125] value=" "
      value[2]: Dimension[125,128] name="px" value=2 integer name[126,128] value[125,126]
      value[3]: Whitespace[128,129] value=" "
      value[4]: Dimension[129,132] name="px" value=4 integer name[130,132] value[129,130]
      value[5]: Whitespace[132,133] value=" "
      value[6]: Ident[133,137] value="gray"
      value[7]: Comma[137,138] value=","
      value[8]: Whitespace[138,139] value="\n"
      value[9]: Whitespace[198,199] value="\n"
      value[10]: Whitespace[259,260] value="\n"
      value[11]: Dimension[260,266] name="px" value=1000 integer name[264,266] value[260,264]
      value[12]: Whitespace[266,267] value=" "
      value[13]: Whitespace[279,280] value=" "
      value[14]: Dimension[280,286] name="px" value=1000 integer name[284,286] value[280,284]
      value[15]: Whitespace[286,287] value=" "
      value[16]: Dimension[287,290] name="px" value=2 integer name[288,290] value[287,288]
      value[17]: Whitespace[290,291] value=" "
      value[18]: Hash[291,295] value="aaa" id name[292,295]
      value[19]: Comma[295,296] value=","
      value[20]: Dimension[296,301] name="px" value=100 integer name[299,301] value[296,299]
      value[21]: Whitespace[301,302] value=" "
      value[22]: Dimension[302,306] name="px" value=-1 integer name[304,306] value[302,304]
      value[23]: Whitespace[306,307] value=" "
      value[24]: Dimension[307,310] name="px" value=2 integer name[308,310] value[307,308]
      value[25]: Whitespace[310,311] value=" "
      value[26]: Ident[311,320] value="lightgray"
  rules[2]: QualifiedRule[324,459] block[332,459]
    prelude[0]: Delim[324,325] value="."
    prelude[1]: Ident[325,331] value="tokens"
    prelude[2]: Whitespace[331,332] value=" "
    declarations[0]: Declaration[334,409] name="color" important name[334,339] value[361,364]
      value: Ident[361,364] value="red"
    declarations[1]: Declaration[411,456] name="transform" name[411,420] value[421,456]
      value: Function[421,456] name="translate" name[421,430]
        value: Dimension[441,445] name="px" value=10 integer name[443,445] value[441,443]
  rules[3]: AtRule[460,573] name="font-face" name[461,470] block[471,573]
    prelude: Whitespace[470,471] value=" "
    declarations[0]: Declaration[473,491] name="font-family" name[473,484] value[485,491]
      value: String[485,491] value="Name" value[486,490]
    declarations[1]: Declaration[493,570] name="src" name[493,496] value[497,560]
      value[0]: Function[497,530] name="local" name[497,502]
        value: String[513,519] value="Name" value[514,518]
      value[1]: Comma[530,531] value=","
      value[2]: Function[544,560] name="url" name[544,547]
        value: String[548,559] value="font.woff" value[549,558]
  rules[4]: QualifiedRule[574,656] block[582,656]
    prelude[0]: Delim[574,575] value="."
    prelude[1]: Ident[575,581] value="opaque"
    prelude[2]: Whitespace[581,582] value=" "
    declarations[0]: Declaration[584,610] name="--value" name[584,591] value[592,610]
      value[0]: Ident[592,593] value="a"
      value[1]: Ident[609,610] value="b"
    declarations[1]: Declaration[612,653] name="width" name[612,617] value[618,653]
      value: Function[618,653] name="var" name[618,621]
        value[0]: Ident[622,629] value="--value"
        value[1]: Comma[629,630] value=","
        value[2]: Dimension[649,652] name="px" value=1 integer name[650,652] value[649,650]
  rules[5]: QualifiedRule[657,701] block[665,701]
    prelude[0]: Delim[657,658] value="."
    prelude[1]: Ident[658,664] value="atomic"
    prelude[2]: Whitespace[664,665] value=" "
    declarations: Declaration[667,698] name="font-family" name[667,678] value[679,698]
      value[0]: Ident[679,680] value="a"
      value[1]: Ident[697,698] value="b"
  rules[6]: QualifiedRule[702,797] block[711,797]
    prelude[0]: Delim[702,703] value="."
    prelude[1]: Ident[703,710] value="escaped"
    prelude[2]: Whitespace[710,711] value=" "
    declarations[0]: Declaration[713,752] name="animation-name" important name[713,727] value[739,742]
      value: Ident[739,742] value="r"
    declarations[1]: Declaration[754,794] name="font-family" important name[754,765] value[766,784]
      value[0]: Ident[766,767] value="a"
      value[1]: Whitespace[767,768] value=" "
      value[2]: Whitespace[780,781] value=" "
      value[3]: Ident[781,784] value="r"
```

## prints {"mode":"beautify"}: code

```
.a {
  background:
    linear-gradient(blue, red),
    /* first */ /* second */ linear-gradient(white, black);
}
.shadow {
  box-shadow:
    2px 2px 4px gray,
    /* first long long long long long long long long comment */
    /* second long long long long long long long long comment */
    1000px /* middle */ 1000px 2px #aaa,
    100px -1px 2px lightgray;
}
.tokens {
  color/* name */:/* value */ red
    /* before */ !/* inside */important/* after */;
  transform: translate(/* lead */ 10px /* tail */);
}
@font-face {
  font-family: "Name";
  src: local(/* name */ "Name" /* tail */), /* between */ url("font.woff")
      /* last */;
}
.opaque {
  --value: a/* KEEP TOKEN */b;
  width: var(--value, /* KEEP FALLBACK */ 1px);
}
.atomic {
  font-family: a/* KEEP FAMILY */b;
}
.escaped {
  animation-name:/* lead */ \72  !important;
  font-family: a /* middle */ \72  !important;
}

```

## prints {"mode":"minify"}: code

```
.a{background:linear-gradient(blue,red),linear-gradient(#fff,#000)}.shadow{box-shadow:2px 2px 4px gray,1000px 1000px 2px#aaa,100px -1px 2px#d3d3d3}.tokens{color:red!important;transform:translate(10px)}@font-face{font-family:Name;src:local("Name"),url(font.woff)}.opaque{--value:a b;width:var(--value,1px)}.atomic{font-family:a b}.escaped{font-family:a r!important;animation-name:r!important}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
.a {
  background:
    linear-gradient(blue, red),
    /* first */ /* second */
    linear-gradient(white, black);
}
.shadow {
  box-shadow:
    2px 2px 4px gray,
    /* first long long long long long long long long comment */
    /* second long long long long long long long long comment */
    1000px /* middle */ 1000px 2px #aaa,
    100px -1px 2px lightgray;
}
.tokens {
  color/* name */:/* value */ red
    /* before */ !/* inside */important/* after */;
  transform: translate(
    /* lead */ 10px /* tail */
  );
}
@font-face {
  font-family: "Name";
  src:
    local(/* name */ "Name" /* tail */),
    /* between */ url("font.woff")
      /* last */;
}
.opaque {
  --value: a/* KEEP TOKEN */b;
  width: var(
    --value,
    /* KEEP FALLBACK */ 1px
  );
}
.atomic {
  font-family: a/* KEEP FAMILY */b;
}
.escaped {
  animation-name:/* lead */ \72  !important;
  font-family: a /* middle */ \72  !important;
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
.a {
  background: linear-gradient(blue, red), /* first */ /* second */ linear-gradient(white, black);
}
.shadow {
  box-shadow:
    2px 2px 4px gray,
    /* first long long long long long long long long comment */
    /* second long long long long long long long long comment */ 1000px /* middle */ 1000px 2px #aaa,
    100px -1px 2px lightgray;
}
.tokens {
  color/* name */:/* value */ red /* before */ !/* inside */important/* after */;
  transform: translate(/* lead */ 10px /* tail */);
}
@font-face {
  font-family: "Name";
  src: local(/* name */ "Name" /* tail */), /* between */ url("font.woff") /* last */;
}
.opaque {
  --value: a/* KEEP TOKEN */b;
  width: var(--value, /* KEEP FALLBACK */ 1px);
}
.atomic {
  font-family: a/* KEEP FAMILY */b;
}
.escaped {
  animation-name:/* lead */ \72  !important;
  font-family: a /* middle */ \72  !important;
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
.a {
    background:
        linear-gradient(blue, red),
        /* first */ /* second */
        linear-gradient(white, black);
}
.shadow {
    box-shadow:
        2px 2px 4px gray,
        /* first long long long long long long long long comment */
        /* second long long long long long long long long comment */
        1000px /* middle */ 1000px 2px
            #aaa,
        100px -1px 2px lightgray;
}
.tokens {
    color/* name */:/* value */ red
        /* before */ !/* inside */important/* after */;
    transform: translate(
        /* lead */ 10px /* tail */
    );
}
@font-face {
    font-family: "Name";
    src:
        local(
                /* name */ "Name"
                    /* tail */
            ),
        /* between */ url("font.woff")
            /* last */;
}
.opaque {
    --value: a/* KEEP TOKEN */b;
    width: var(
        --value,
        /* KEEP FALLBACK */ 1px
    );
}
.atomic {
    font-family: a/* KEEP FAMILY */b;
}
.escaped {
    animation-name:/* lead */ \72  !important;
    font-family: a /* middle */ \72  !important;
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.a {
  background: linear-gradient(blue, red), linear-gradient(white, black);
}
.shadow {
  box-shadow:
    2px 2px 4px gray,
    1000px 1000px 2px #aaa,
    100px -1px 2px lightgray;
}
.tokens {
  color: red !important;
  transform: translate(10px);
}
@font-face {
  font-family: "Name";
  src: local("Name"), url("font.woff");
}
.opaque {
  --value: a/* KEEP TOKEN */b;
  width: var(--value, 1px);
}
.atomic {
  font-family: a b;
}
.escaped {
  animation-name: \72  !important;
  font-family: a \72  !important;
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.a{background:linear-gradient(blue,red),linear-gradient(#fff,#000)}.shadow{box-shadow:2px 2px 4px gray,1000px 1000px 2px#aaa,100px -1px 2px#d3d3d3}.tokens{color:red!important;transform:translate(10px)}@font-face{font-family:Name;src:local("Name"),url(font.woff)}.opaque{--value:a b;width:var(--value,1px)}.atomic{font-family:a b}.escaped{font-family:a r!important;animation-name:r!important}
```

## prints {"mode":"copy"}: code

```
.a { background:linear-gradient(blue,red), /* first */ /* second */ linear-gradient(white,black); }
.shadow { box-shadow:2px 2px 4px gray,
/* first long long long long long long long long comment */
/* second long long long long long long long long comment */
1000px /* middle */ 1000px 2px #aaa,100px -1px 2px lightgray; }
.tokens { color/* name */:/* value */red/* before */!/* inside */important/* after */; transform:translate(/* lead */10px/* tail */); }
@font-face { font-family:"Name"; src:local(/* name */"Name"/* tail */),/* between */url("font.woff")/* last */; }
.opaque { --value:a/* KEEP TOKEN */b; width:var(--value,/* KEEP FALLBACK */1px); }
.atomic { font-family:a/* KEEP FAMILY */b; }
.escaped { animation-name:/* lead */ \72!important; font-family:a /* middle */ \72!important; }

```
