## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,17] ident[17,28] colon[28,29] whitespace[29,30] string[30,41|31,40] semicolon[41,42] whitespace[42,47] ident[47,50] colon[50,51] whitespace[51,52] function[52,56|52,55] string[56,95|57,94] right-parenthesis[95,96] whitespace[96,97] function[97,104|97,103] string[104,111|105,110] right-parenthesis[111,112] comma[112,113] whitespace[113,122] function[122,126|122,125] string[126,164|127,163] right-parenthesis[164,165] whitespace[165,166] function[166,173|166,172] string[173,179|174,178] right-parenthesis[179,180] semicolon[180,181] whitespace[181,182] right-curly-bracket[182,183] whitespace[183,184] at-keyword[184,194|185,194] whitespace[194,195] left-curly-bracket[195,196] whitespace[196,197] ident[197,208] colon[208,209] whitespace[209,210] string[210,221|211,220] semicolon[221,222] whitespace[222,223] ident[223,226] colon[226,227] whitespace[227,228] function[228,232|228,231] string[232,271|233,270] right-parenthesis[271,272] whitespace[272,273] function[273,280|273,279] string[280,287|281,286] right-parenthesis[287,288] comma[288,289] whitespace[289,290] function[290,294|290,293] string[294,332|295,331] right-parenthesis[332,333] whitespace[333,334] function[334,341|334,340] string[341,347|342,346] right-parenthesis[347,348] semicolon[348,349] whitespace[349,350] right-curly-bracket[350,351] whitespace[351,352] at-keyword[352,362|353,362] left-curly-bracket[362,363] whitespace[363,368] ident[368,379] colon[379,380] whitespace[380,381] string[381,392|382,391] semicolon[392,393] whitespace[393,398] ident[398,401] colon[401,402] whitespace[402,403] function[403,407|403,406] string[407,446|408,445] right-parenthesis[446,447] whitespace[447,448] function[448,455|448,454] string[455,462|456,461] right-parenthesis[462,463] comma[463,464] whitespace[464,473] function[473,477|473,476] string[477,515|478,514] right-parenthesis[515,516] whitespace[516,517] function[517,524|517,523] string[524,530|525,529] right-parenthesis[530,531] semicolon[531,532] whitespace[532,533] right-curly-bracket[533,534] whitespace[534,535] at-keyword[535,545|536,545] whitespace[545,547] left-curly-bracket[547,548] whitespace[548,553] ident[553,564] colon[564,565] whitespace[565,566] string[566,577|567,576] semicolon[577,578] whitespace[578,583] ident[583,586] colon[586,587] whitespace[587,588] function[588,592|588,591] string[592,631|593,630] right-parenthesis[631,632] whitespace[632,633] function[633,640|633,639] string[640,647|641,646] right-parenthesis[647,648] comma[648,649] whitespace[649,658] function[658,662|658,661] string[662,700|663,699] right-parenthesis[700,701] whitespace[701,702] function[702,709|702,708] string[709,715|710,714] right-parenthesis[715,716] semicolon[716,717] whitespace[717,718] right-curly-bracket[718,719] whitespace[719,720] at-keyword[720,730|721,730] whitespace[730,731] left-curly-bracket[731,732] whitespace[732,733] ident[733,744] whitespace[744,745] colon[745,746] whitespace[746,747] string[747,758|748,757] whitespace[758,759] semicolon[759,760] whitespace[760,761] ident[761,764] whitespace[764,765] colon[765,766] whitespace[766,767] function[767,771|767,770] whitespace[771,772] string[772,811|773,810] whitespace[811,812] right-parenthesis[812,813] whitespace[813,814] function[814,821|814,820] whitespace[821,822] string[822,829|823,828] whitespace[829,830] right-parenthesis[830,831] whitespace[831,832] comma[832,833] whitespace[833,834] function[834,838|834,837] whitespace[838,839] string[839,877|840,876] whitespace[877,878] right-parenthesis[878,879] whitespace[879,880] function[880,887|880,886] whitespace[887,888] string[888,894|889,893] whitespace[894,895] right-parenthesis[895,896] whitespace[896,897] semicolon[897,898] whitespace[898,899] right-curly-bracket[899,900] whitespace[900,901] at-keyword[901,911|902,911] whitespace[911,913] left-curly-bracket[913,914] whitespace[914,916] ident[916,927] whitespace[927,929] colon[929,930] whitespace[930,932] string[932,943|933,942] whitespace[943,945] semicolon[945,946] whitespace[946,948] ident[948,951] whitespace[951,953] colon[953,954] whitespace[954,956] function[956,960|956,959] whitespace[960,962] string[962,1001|963,1000] whitespace[1001,1003] right-parenthesis[1003,1004] whitespace[1004,1006] function[1006,1013|1006,1012] whitespace[1013,1015] string[1015,1022|1016,1021] whitespace[1022,1024] right-parenthesis[1024,1025] whitespace[1025,1027] comma[1027,1028] whitespace[1028,1030] function[1030,1034|1030,1033] whitespace[1034,1036] string[1036,1074|1037,1073] whitespace[1074,1076] right-parenthesis[1076,1077] whitespace[1077,1079] function[1079,1086|1079,1085] whitespace[1086,1089] string[1089,1095|1090,1094] whitespace[1095,1097] right-parenthesis[1097,1098] whitespace[1098,1100] semicolon[1100,1101] whitespace[1101,1103] right-curly-bracket[1103,1104] whitespace[1104,1105] end=1105
```

## parses: tree

```
Stylesheet[0,1105]
  rules[0]: AtRule[0,183] name="font-face" name[1,10] block[11,183]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[17,41] name="font-family" name[17,28] value[30,41]
      value: String[30,41] value="Open Sans" value[31,40]
    declarations[1]: Declaration[47,180] name="src" name[47,50] value[52,180]
      value[0]: Function[52,96] name="url" name[52,55]
        value: String[56,95] value="/fonts/OpenSans-Regular-webfont.woff2" value[57,94]
      value[1]: Whitespace[96,97] value=" "
      value[2]: Function[97,112] name="format" name[97,103]
        value: String[104,111] value="woff2" value[105,110]
      value[3]: Comma[112,113] value=","
      value[4]: Whitespace[113,122] value="\n        "
      value[5]: Function[122,165] name="url" name[122,125]
        value: String[126,164] value="/fonts/OpenSans-Regular-webfont.woff" value[127,163]
      value[6]: Whitespace[165,166] value=" "
      value[7]: Function[166,180] name="format" name[166,172]
        value: String[173,179] value="woff" value[174,178]
  rules[1]: AtRule[184,351] name="font-face" name[185,194] block[195,351]
    prelude: Whitespace[194,195] value=" "
    declarations[0]: Declaration[197,221] name="font-family" name[197,208] value[210,221]
      value: String[210,221] value="Open Sans" value[211,220]
    declarations[1]: Declaration[223,348] name="src" name[223,226] value[228,348]
      value[0]: Function[228,272] name="url" name[228,231]
        value: String[232,271] value="/fonts/OpenSans-Regular-webfont.woff2" value[233,270]
      value[1]: Whitespace[272,273] value=" "
      value[2]: Function[273,288] name="format" name[273,279]
        value: String[280,287] value="woff2" value[281,286]
      value[3]: Comma[288,289] value=","
      value[4]: Whitespace[289,290] value="\n"
      value[5]: Function[290,333] name="url" name[290,293]
        value: String[294,332] value="/fonts/OpenSans-Regular-webfont.woff" value[295,331]
      value[6]: Whitespace[333,334] value=" "
      value[7]: Function[334,348] name="format" name[334,340]
        value: String[341,347] value="woff" value[342,346]
  rules[2]: AtRule[352,534] name="font-face" name[353,362] block[362,534]
    declarations[0]: Declaration[368,392] name="font-family" name[368,379] value[381,392]
      value: String[381,392] value="Open Sans" value[382,391]
    declarations[1]: Declaration[398,531] name="src" name[398,401] value[403,531]
      value[0]: Function[403,447] name="url" name[403,406]
        value: String[407,446] value="/fonts/OpenSans-Regular-webfont.woff2" value[408,445]
      value[1]: Whitespace[447,448] value=" "
      value[2]: Function[448,463] name="format" name[448,454]
        value: String[455,462] value="woff2" value[456,461]
      value[3]: Comma[463,464] value=","
      value[4]: Whitespace[464,473] value="\n        "
      value[5]: Function[473,516] name="url" name[473,476]
        value: String[477,515] value="/fonts/OpenSans-Regular-webfont.woff" value[478,514]
      value[6]: Whitespace[516,517] value=" "
      value[7]: Function[517,531] name="format" name[517,523]
        value: String[524,530] value="woff" value[525,529]
  rules[3]: AtRule[535,719] name="font-face" name[536,545] block[547,719]
    prelude: Whitespace[545,547] value="  "
    declarations[0]: Declaration[553,577] name="font-family" name[553,564] value[566,577]
      value: String[566,577] value="Open Sans" value[567,576]
    declarations[1]: Declaration[583,716] name="src" name[583,586] value[588,716]
      value[0]: Function[588,632] name="url" name[588,591]
        value: String[592,631] value="/fonts/OpenSans-Regular-webfont.woff2" value[593,630]
      value[1]: Whitespace[632,633] value=" "
      value[2]: Function[633,648] name="format" name[633,639]
        value: String[640,647] value="woff2" value[641,646]
      value[3]: Comma[648,649] value=","
      value[4]: Whitespace[649,658] value="\n        "
      value[5]: Function[658,701] name="url" name[658,661]
        value: String[662,700] value="/fonts/OpenSans-Regular-webfont.woff" value[663,699]
      value[6]: Whitespace[701,702] value=" "
      value[7]: Function[702,716] name="format" name[702,708]
        value: String[709,715] value="woff" value[710,714]
  rules[4]: AtRule[720,900] name="font-face" name[721,730] block[731,900]
    prelude: Whitespace[730,731] value="\n"
    declarations[0]: Declaration[733,759] name="font-family" name[733,744] value[747,758]
      value: String[747,758] value="Open Sans" value[748,757]
    declarations[1]: Declaration[761,897] name="src" name[761,764] value[767,896]
      value[0]: Function[767,813] name="url" name[767,770]
        value[0]: Whitespace[771,772] value="\n"
        value[1]: String[772,811] value="/fonts/OpenSans-Regular-webfont.woff2" value[773,810]
        value[2]: Whitespace[811,812] value="\n"
      value[1]: Whitespace[813,814] value="\n"
      value[2]: Function[814,831] name="format" name[814,820]
        value[0]: Whitespace[821,822] value="\n"
        value[1]: String[822,829] value="woff2" value[823,828]
        value[2]: Whitespace[829,830] value="\n"
      value[3]: Whitespace[831,832] value="\n"
      value[4]: Comma[832,833] value=","
      value[5]: Whitespace[833,834] value="\n"
      value[6]: Function[834,879] name="url" name[834,837]
        value[0]: Whitespace[838,839] value="\n"
        value[1]: String[839,877] value="/fonts/OpenSans-Regular-webfont.woff" value[840,876]
        value[2]: Whitespace[877,878] value="\n"
      value[7]: Whitespace[879,880] value="\n"
      value[8]: Function[880,896] name="format" name[880,886]
        value[0]: Whitespace[887,888] value="\n"
        value[1]: String[888,894] value="woff" value[889,893]
        value[2]: Whitespace[894,895] value="\n"
  rules[5]: AtRule[901,1104] name="font-face" name[902,911] block[913,1104]
    prelude: Whitespace[911,913] value="\n\n"
    declarations[0]: Declaration[916,945] name="font-family" name[916,927] value[932,943]
      value: String[932,943] value="Open Sans" value[933,942]
    declarations[1]: Declaration[948,1100] name="src" name[948,951] value[956,1098]
      value[0]: Function[956,1004] name="url" name[956,959]
        value[0]: Whitespace[960,962] value="\n\n"
        value[1]: String[962,1001] value="/fonts/OpenSans-Regular-webfont.woff2" value[963,1000]
        value[2]: Whitespace[1001,1003] value="\n\n"
      value[1]: Whitespace[1004,1006] value="\n\n"
      value[2]: Function[1006,1025] name="format" name[1006,1012]
        value[0]: Whitespace[1013,1015] value="\n\n"
        value[1]: String[1015,1022] value="woff2" value[1016,1021]
        value[2]: Whitespace[1022,1024] value="\n\n"
      value[3]: Whitespace[1025,1027] value="\n\n"
      value[4]: Comma[1027,1028] value=","
      value[5]: Whitespace[1028,1030] value="\n\n"
      value[6]: Function[1030,1077] name="url" name[1030,1033]
        value[0]: Whitespace[1034,1036] value="\n\n"
        value[1]: String[1036,1074] value="/fonts/OpenSans-Regular-webfont.woff" value[1037,1073]
        value[2]: Whitespace[1074,1076] value="\n\n"
      value[7]: Whitespace[1077,1079] value="\n\n"
      value[8]: Function[1079,1098] name="format" name[1079,1085]
        value[0]: Whitespace[1086,1089] value="\n\n\n"
        value[1]: String[1089,1095] value="woff" value[1090,1094]
        value[2]: Whitespace[1095,1097] value="\n\n"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "Open Sans";
  src:
    url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
    url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face {
  font-family: "Open Sans";
  src:
    url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
    url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face {
  font-family: "Open Sans";
  src:
    url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
    url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face {
  font-family: "Open Sans";
  src:
    url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
    url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face {
  font-family: "Open Sans";
  src:
    url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
    url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face {
  font-family: "Open Sans";

  src:
    url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
    url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:Open Sans;src:url(/fonts/OpenSans-Regular-webfont.woff2)format("woff2"),url(/fonts/OpenSans-Regular-webfont.woff)format("woff")}@font-face{font-family:Open Sans;src:url(/fonts/OpenSans-Regular-webfont.woff2)format("woff2"),url(/fonts/OpenSans-Regular-webfont.woff)format("woff")}@font-face{font-family:Open Sans;src:url(/fonts/OpenSans-Regular-webfont.woff2)format("woff2"),url(/fonts/OpenSans-Regular-webfont.woff)format("woff")}@font-face{font-family:Open Sans;src:url(/fonts/OpenSans-Regular-webfont.woff2)format("woff2"),url(/fonts/OpenSans-Regular-webfont.woff)format("woff")}@font-face{font-family:Open Sans;src:url(/fonts/OpenSans-Regular-webfont.woff2)format("woff2"),url(/fonts/OpenSans-Regular-webfont.woff)format("woff")}@font-face{font-family:Open Sans;src:url(/fonts/OpenSans-Regular-webfont.woff2)format("woff2"),url(/fonts/OpenSans-Regular-webfont.woff)format("woff")}
```

## prints {"mode":"copy"}: code

```
@font-face {
    font-family: "Open Sans";
    src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
        url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face {
font-family: "Open Sans";
src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face{
    font-family: "Open Sans";
    src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
        url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face  {
    font-family: "Open Sans";
    src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"),
        url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
}
@font-face
{
font-family
:
"Open Sans"
;
src
:
url(
"/fonts/OpenSans-Regular-webfont.woff2"
)
format(
"woff2"
)
,
url(
"/fonts/OpenSans-Regular-webfont.woff"
)
format(
"woff"
)
;
}
@font-face

{

font-family

:

"Open Sans"

;

src

:

url(

"/fonts/OpenSans-Regular-webfont.woff2"

)

format(

"woff2"

)

,

url(

"/fonts/OpenSans-Regular-webfont.woff"

)

format(


"woff"

)

;

}

```
