## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] string[16,41|17,40] semicolon[41,42] whitespace[42,43] at-keyword[43,53|44,53] whitespace[53,54] ident[54,58] whitespace[58,59] function[59,63|59,62] string[63,88|64,87] right-parenthesis[88,89] semicolon[89,90] whitespace[90,91] at-keyword[91,101|92,101] whitespace[101,102] ident[102,106] whitespace[106,107] string[107,132|108,131] whitespace[132,133] semicolon[133,134] whitespace[134,135] at-keyword[135,145|136,145] whitespace[145,147] ident[147,151] whitespace[151,153] string[153,178|154,177] whitespace[178,180] semicolon[180,181] whitespace[181,182] at-keyword[182,192|183,192] whitespace[192,193] ident[193,197] whitespace[197,198] string[198,223|199,222] whitespace[223,224] semicolon[224,225] whitespace[225,226] at-keyword[226,236|227,236] whitespace[236,238] ident[238,242] whitespace[242,244] string[244,269|245,268] whitespace[269,271] semicolon[271,272] whitespace[272,273] at-keyword[273,283|274,283] whitespace[283,284] ident[284,368] whitespace[368,369] string[369,394|370,393] semicolon[394,395] whitespace[395,396] at-keyword[396,406|397,406] whitespace[406,407] ident[407,491] whitespace[491,492] string[492,517|493,516] whitespace[517,518] semicolon[518,519] whitespace[519,520] at-keyword[520,530|521,530] whitespace[530,532] ident[532,616] whitespace[616,618] string[618,643|619,642] whitespace[643,645] semicolon[645,646] whitespace[646,647] at-keyword[647,657|648,657] whitespace[657,658] string[658,682|659,681] semicolon[682,683] whitespace[683,684] at-keyword[684,694|685,694] whitespace[694,695] function[695,699|695,698] string[699,723|700,722] right-parenthesis[723,724] semicolon[724,725] whitespace[725,726] at-keyword[726,736|727,736] whitespace[736,737] function[737,741|737,740] string[741,765|742,764] right-parenthesis[765,766] whitespace[766,767] semicolon[767,768] whitespace[768,769] at-keyword[769,779|770,779] whitespace[779,781] function[781,785|781,784] string[785,809|786,808] right-parenthesis[809,810] whitespace[810,812] semicolon[812,813] whitespace[813,814] at-keyword[814,824|815,824] whitespace[824,825] function[825,829|825,828] string[829,853|830,852] right-parenthesis[853,854] semicolon[854,855] whitespace[855,856] at-keyword[856,866|857,866] whitespace[866,868] function[868,872|868,871] string[872,896|873,895] right-parenthesis[896,897] semicolon[897,898] whitespace[898,899] at-keyword[899,909|900,909] whitespace[909,910] function[910,914|910,913] string[914,1008|915,1007] right-parenthesis[1008,1009] semicolon[1009,1010] whitespace[1010,1011] at-keyword[1011,1021|1012,1021] whitespace[1021,1022] function[1022,1026|1022,1025] string[1026,1125|1027,1124] right-parenthesis[1125,1126] semicolon[1126,1127] whitespace[1127,1128] at-keyword[1128,1138|1129,1138] whitespace[1138,1140] function[1140,1144|1140,1143] string[1144,1243|1145,1242] right-parenthesis[1243,1244] semicolon[1244,1245] whitespace[1245,1246] end=1246
```

## parses: tree

```
Stylesheet[0,1246]
  rules[0]: AtRule[0,41] name="namespace" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="toto"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: String[16,41] value="http://toto.example.org" value[17,40]
  rules[1]: AtRule[43,89] name="namespace" name[44,53]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,58] value="toto"
    prelude[2]: Whitespace[58,59] value=" "
    prelude[3]: Function[59,89] name="url" name[59,62]
      value: String[63,88] value="http://toto.example.org" value[64,87]
  rules[2]: AtRule[91,133] name="namespace" name[92,101]
    prelude[0]: Whitespace[101,102] value=" "
    prelude[1]: Ident[102,106] value="toto"
    prelude[2]: Whitespace[106,107] value=" "
    prelude[3]: String[107,132] value="http://toto.example.org" value[108,131]
    prelude[4]: Whitespace[132,133] value=" "
  rules[3]: AtRule[135,180] name="namespace" name[136,145]
    prelude[0]: Whitespace[145,147] value="  "
    prelude[1]: Ident[147,151] value="toto"
    prelude[2]: Whitespace[151,153] value="  "
    prelude[3]: String[153,178] value="http://toto.example.org" value[154,177]
    prelude[4]: Whitespace[178,180] value="  "
  rules[4]: AtRule[182,224] name="namespace" name[183,192]
    prelude[0]: Whitespace[192,193] value="\n"
    prelude[1]: Ident[193,197] value="toto"
    prelude[2]: Whitespace[197,198] value="\n"
    prelude[3]: String[198,223] value="http://toto.example.org" value[199,222]
    prelude[4]: Whitespace[223,224] value="\n"
  rules[5]: AtRule[226,271] name="namespace" name[227,236]
    prelude[0]: Whitespace[236,238] value="\n\n"
    prelude[1]: Ident[238,242] value="toto"
    prelude[2]: Whitespace[242,244] value="\n\n"
    prelude[3]: String[244,269] value="http://toto.example.org" value[245,268]
    prelude[4]: Whitespace[269,271] value="\n\n"
  rules[6]: AtRule[273,394] name="namespace" name[274,283]
    prelude[0]: Whitespace[283,284] value=" "
    prelude[1]: Ident[284,368] value="very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace"
    prelude[2]: Whitespace[368,369] value=" "
    prelude[3]: String[369,394] value="http://toto.example.org" value[370,393]
  rules[7]: AtRule[396,518] name="namespace" name[397,406]
    prelude[0]: Whitespace[406,407] value="\n"
    prelude[1]: Ident[407,491] value="very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace"
    prelude[2]: Whitespace[491,492] value="\n"
    prelude[3]: String[492,517] value="http://toto.example.org" value[493,516]
    prelude[4]: Whitespace[517,518] value="\n"
  rules[8]: AtRule[520,645] name="namespace" name[521,530]
    prelude[0]: Whitespace[530,532] value="\n\n"
    prelude[1]: Ident[532,616] value="very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace"
    prelude[2]: Whitespace[616,618] value="\n\n"
    prelude[3]: String[618,643] value="http://toto.example.org" value[619,642]
    prelude[4]: Whitespace[643,645] value="\n\n"
  rules[9]: AtRule[647,682] name="namespace" name[648,657]
    prelude[0]: Whitespace[657,658] value=" "
    prelude[1]: String[658,682] value="http://example.com/foo" value[659,681]
  rules[10]: AtRule[684,724] name="namespace" name[685,694]
    prelude[0]: Whitespace[694,695] value=" "
    prelude[1]: Function[695,724] name="url" name[695,698]
      value: String[699,723] value="http://example.com/foo" value[700,722]
  rules[11]: AtRule[726,767] name="namespace" name[727,736]
    prelude[0]: Whitespace[736,737] value=" "
    prelude[1]: Function[737,766] name="url" name[737,740]
      value: String[741,765] value="http://example.com/foo" value[742,764]
    prelude[2]: Whitespace[766,767] value=" "
  rules[12]: AtRule[769,812] name="namespace" name[770,779]
    prelude[0]: Whitespace[779,781] value="  "
    prelude[1]: Function[781,810] name="url" name[781,784]
      value: String[785,809] value="http://example.com/foo" value[786,808]
    prelude[2]: Whitespace[810,812] value="  "
  rules[13]: AtRule[814,854] name="namespace" name[815,824]
    prelude[0]: Whitespace[824,825] value="\n"
    prelude[1]: Function[825,854] name="url" name[825,828]
      value: String[829,853] value="http://example.com/foo" value[830,852]
  rules[14]: AtRule[856,897] name="namespace" name[857,866]
    prelude[0]: Whitespace[866,868] value="\n\n"
    prelude[1]: Function[868,897] name="url" name[868,871]
      value: String[872,896] value="http://example.com/foo" value[873,895]
  rules[15]: AtRule[899,1009] name="namespace" name[900,909]
    prelude[0]: Whitespace[909,910] value=" "
    prelude[1]: Function[910,1009] name="url" name[910,913]
      value: String[914,1008] value="http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very" value[915,1007]
  rules[16]: AtRule[1011,1126] name="namespace" name[1012,1021]
    prelude[0]: Whitespace[1021,1022] value="\n"
    prelude[1]: Function[1022,1126] name="url" name[1022,1025]
      value: String[1026,1125] value="http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very" value[1027,1124]
  rules[17]: AtRule[1128,1244] name="namespace" name[1129,1138]
    prelude[0]: Whitespace[1138,1140] value="\n\n"
    prelude[1]: Function[1140,1244] name="url" name[1140,1143]
      value: String[1144,1243] value="http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very" value[1145,1242]
```

## prints {"mode":"beautify"}: code

```
@namespace toto "http://toto.example.org";
@namespace toto url("http://toto.example.org");
@namespace toto "http://toto.example.org";
@namespace toto "http://toto.example.org";
@namespace toto "http://toto.example.org";
@namespace toto "http://toto.example.org";
@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";
@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";
@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";
@namespace "http://example.com/foo";
@namespace url("http://example.com/foo");
@namespace url("http://example.com/foo");
@namespace url("http://example.com/foo");
@namespace url("http://example.com/foo");
@namespace url("http://example.com/foo");
@namespace url("http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very");
@namespace url("http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very");
@namespace url("http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very");

```

## prints {"mode":"minify"}: code

```
@namespace toto "http://toto.example.org";@namespace toto url(http://toto.example.org);@namespace toto "http://toto.example.org";@namespace toto "http://toto.example.org";@namespace toto "http://toto.example.org";@namespace toto "http://toto.example.org";@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";@namespace "http://example.com/foo";@namespace url(http://example.com/foo);@namespace url(http://example.com/foo);@namespace url(http://example.com/foo);@namespace url(http://example.com/foo);@namespace url(http://example.com/foo);@namespace url(http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very);@namespace url(http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very);@namespace url(http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very);
```

## prints {"mode":"copy"}: code

```
@namespace toto "http://toto.example.org";
@namespace toto url("http://toto.example.org");
@namespace toto "http://toto.example.org" ;
@namespace  toto  "http://toto.example.org"  ;
@namespace
toto
"http://toto.example.org"
;
@namespace

toto

"http://toto.example.org"

;
@namespace very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace "http://toto.example.org";
@namespace
very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace
"http://toto.example.org"
;
@namespace

very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-namespace

"http://toto.example.org"

;
@namespace "http://example.com/foo";
@namespace url("http://example.com/foo");
@namespace url("http://example.com/foo") ;
@namespace  url("http://example.com/foo")  ;
@namespace
url("http://example.com/foo");
@namespace

url("http://example.com/foo");
@namespace url("http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very");
@namespace
url("http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very");
@namespace

url("http://example.com/foo/very/very/very/very/very/very/very/very/very/very/very/very/very/very/very");

```
