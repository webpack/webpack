## tokenizes: tokens

```
do[0,2] comment[3,8|5,8|3,5]// ;[9,10] while[11,16] ([16,17] num[17,18] )[18,19] for[20,23] ([23,24] name[24,25] in[26,28] name[29,30] )[30,31] comment[32,37|34,37|32,34]// ;[38,39] for[40,43] ([43,44] name[44,45] name[46,48] name[49,50] )[50,51] comment[52,57|54,57|52,54]// ;[58,59] for[60,63] ([63,64] ;[64,65] ;[65,66] )[66,67] comment[68,73|70,73|68,70]// ;[74,75] if[76,78] ([78,79] name[79,80] )[80,81] comment[82,87|84,87|82,84]// ;[88,89] else[90,94] comment[95,101|97,101|95,97]// ;[102,103] while[104,109] ([109,110] name[110,111] )[111,112] comment[113,118|115,118|113,115]// ;[119,120] with[121,125] ([125,126] name[126,127] )[127,128] comment[129,134|131,134|129,131]// ;[135,136] do[138,140] comment[141,146|143,146|141,143]// ;[147,148] while[149,154] ([154,155] num[155,156] )[156,157] for[158,161] ([161,162] name[162,163] in[164,166] name[167,168] )[168,169] comment[170,175|172,175|170,172]// ;[176,177] for[178,181] ([181,182] name[182,183] name[184,186] name[187,188] )[188,189] comment[190,195|192,195|190,192]// ;[196,197] for[198,201] ([201,202] ;[202,203] ;[203,204] )[204,205] comment[206,211|208,211|206,208]// ;[212,213] if[214,216] ([216,217] name[217,218] )[218,219] comment[220,225|222,225|220,222]// ;[226,227] else[228,232] comment[233,239|235,239|233,235]// ;[240,241] while[242,247] ([247,248] name[248,249] )[249,250] comment[251,256|253,256|251,253]// ;[257,258] with[259,263] ([263,264] name[264,265] )[265,266] comment[267,272|269,272|267,269]// ;[273,274] do[276,278] comment[279,287|281,285|279,281]/* ;[288,289] while[290,295] ([295,296] num[296,297] )[297,298] for[299,302] ([302,303] name[303,304] in[305,307] name[308,309] )[309,310] comment[311,319|313,317|311,313]/* ;[320,321] for[322,325] ([325,326] name[326,327] name[328,330] name[331,332] )[332,333] comment[334,342|336,340|334,336]/* ;[343,344] for[345,348] ([348,349] ;[349,350] ;[350,351] )[351,352] comment[353,361|355,361|353,355]// ;[362,363] if[364,366] ([366,367] name[367,368] )[368,369] comment[370,378|372,376|370,372]/* ;[379,380] else[381,385] comment[386,395|388,393|386,388]/* ;[396,397] while[398,403] ([403,404] name[404,405] )[405,406] comment[407,415|409,413|407,409]/* ;[416,417] with[418,422] ([422,423] name[423,424] )[424,425] comment[426,434|428,432|426,428]/* ;[435,436] do[438,440] comment[441,449|443,447|441,443]/* ;[450,451] while[452,457] ([457,458] num[458,459] )[459,460] for[461,464] ([464,465] name[465,466] in[467,469] name[470,471] )[471,472] comment[473,481|475,479|473,475]/* ;[482,483] for[484,487] ([487,488] name[488,489] name[490,492] name[493,494] )[494,495] comment[496,504|498,502|496,498]/* ;[505,506] for[507,510] ([510,511] ;[511,512] ;[512,513] )[513,514] comment[515,523|517,523|515,517]// ;[524,525] if[526,528] ([528,529] name[529,530] )[530,531] comment[532,540|534,538|532,534]/* ;[541,542] else[543,547] comment[548,557|550,555|548,550]/* ;[558,559] while[560,565] ([565,566] name[566,567] )[567,568] comment[569,577|571,575|569,571]/* ;[578,579] with[580,584] ([584,585] name[585,586] )[586,587] comment[588,596|590,594|588,590]/* ;[597,598] do[600,602] comment[603,611|605,609|603,605]/* ;[612,613] while[614,619] ([619,620] num[620,621] )[621,622] for[623,626] ([626,627] name[627,628] in[629,631] name[632,633] )[633,634] comment[635,643|637,641|635,637]/* ;[644,645] for[646,649] ([649,650] name[650,651] name[652,654] name[655,656] )[656,657] comment[658,666|660,664|658,660]/* ;[667,668] for[669,672] ([672,673] ;[673,674] ;[674,675] )[675,676] comment[677,685|679,685|677,679]// ;[686,687] if[688,690] ([690,691] name[691,692] )[692,693] comment[694,702|696,700|694,696]/* ;[703,704] else[705,709] comment[710,719|712,717|710,712]/* ;[720,721] while[722,727] ([727,728] name[728,729] )[729,730] comment[731,739|733,737|731,733]/* ;[740,741] with[742,746] ([746,747] name[747,748] )[748,749] comment[750,758|752,756|750,752]/* ;[759,760] end=761
```

## parses: tree

```
Program[0,761] sourceType="script"
  body[0]: DoWhileStatement[0,19]
    body: EmptyStatement[9,10]
    test: Literal[17,18] value=1 raw="1"
  body[1]: ForInStatement[20,39]
    left: Identifier[24,25] name="a"
    right: Identifier[29,30] name="b"
    body: EmptyStatement[38,39]
  body[2]: ForOfStatement[40,59]
    left: Identifier[44,45] name="a"
    right: Identifier[49,50] name="b"
    body: EmptyStatement[58,59]
  body[3]: ForStatement[60,75]
    body: EmptyStatement[74,75]
  body[4]: IfStatement[76,103]
    test: Identifier[79,80] name="a"
    consequent: EmptyStatement[88,89]
    alternate: EmptyStatement[102,103]
  body[5]: WhileStatement[104,120]
    test: Identifier[110,111] name="a"
    body: EmptyStatement[119,120]
  body[6]: WithStatement[121,136]
    object: Identifier[126,127] name="a"
    body: EmptyStatement[135,136]
  body[7]: DoWhileStatement[138,157]
    body: EmptyStatement[147,148]
    test: Literal[155,156] value=1 raw="1"
  body[8]: ForInStatement[158,177]
    left: Identifier[162,163] name="a"
    right: Identifier[167,168] name="b"
    body: EmptyStatement[176,177]
  body[9]: ForOfStatement[178,197]
    left: Identifier[182,183] name="a"
    right: Identifier[187,188] name="b"
    body: EmptyStatement[196,197]
  body[10]: ForStatement[198,213]
    body: EmptyStatement[212,213]
  body[11]: IfStatement[214,241]
    test: Identifier[217,218] name="a"
    consequent: EmptyStatement[226,227]
    alternate: EmptyStatement[240,241]
  body[12]: WhileStatement[242,258]
    test: Identifier[248,249] name="a"
    body: EmptyStatement[257,258]
  body[13]: WithStatement[259,274]
    object: Identifier[264,265] name="a"
    body: EmptyStatement[273,274]
  body[14]: DoWhileStatement[276,298]
    body: EmptyStatement[288,289]
    test: Literal[296,297] value=1 raw="1"
  body[15]: ForInStatement[299,321]
    left: Identifier[303,304] name="a"
    right: Identifier[308,309] name="b"
    body: EmptyStatement[320,321]
  body[16]: ForOfStatement[322,344]
    left: Identifier[326,327] name="a"
    right: Identifier[331,332] name="b"
    body: EmptyStatement[343,344]
  body[17]: ForStatement[345,363]
    body: EmptyStatement[362,363]
  body[18]: IfStatement[364,397]
    test: Identifier[367,368] name="a"
    consequent: EmptyStatement[379,380]
    alternate: EmptyStatement[396,397]
  body[19]: WhileStatement[398,417]
    test: Identifier[404,405] name="a"
    body: EmptyStatement[416,417]
  body[20]: WithStatement[418,436]
    object: Identifier[423,424] name="a"
    body: EmptyStatement[435,436]
  body[21]: DoWhileStatement[438,460]
    body: EmptyStatement[450,451]
    test: Literal[458,459] value=1 raw="1"
  body[22]: ForInStatement[461,483]
    left: Identifier[465,466] name="a"
    right: Identifier[470,471] name="b"
    body: EmptyStatement[482,483]
  body[23]: ForOfStatement[484,506]
    left: Identifier[488,489] name="a"
    right: Identifier[493,494] name="b"
    body: EmptyStatement[505,506]
  body[24]: ForStatement[507,525]
    body: EmptyStatement[524,525]
  body[25]: IfStatement[526,559]
    test: Identifier[529,530] name="a"
    consequent: EmptyStatement[541,542]
    alternate: EmptyStatement[558,559]
  body[26]: WhileStatement[560,579]
    test: Identifier[566,567] name="a"
    body: EmptyStatement[578,579]
  body[27]: WithStatement[580,598]
    object: Identifier[585,586] name="a"
    body: EmptyStatement[597,598]
  body[28]: DoWhileStatement[600,622]
    body: EmptyStatement[612,613]
    test: Literal[620,621] value=1 raw="1"
  body[29]: ForInStatement[623,645]
    left: Identifier[627,628] name="a"
    right: Identifier[632,633] name="b"
    body: EmptyStatement[644,645]
  body[30]: ForOfStatement[646,668]
    left: Identifier[650,651] name="a"
    right: Identifier[655,656] name="b"
    body: EmptyStatement[667,668]
  body[31]: ForStatement[669,687]
    body: EmptyStatement[686,687]
  body[32]: IfStatement[688,721]
    test: Identifier[691,692] name="a"
    consequent: EmptyStatement[703,704]
    alternate: EmptyStatement[720,721]
  body[33]: WhileStatement[722,741]
    test: Identifier[728,729] name="a"
    body: EmptyStatement[740,741]
  body[34]: WithStatement[742,760]
    object: Identifier[747,748] name="a"
    body: EmptyStatement[759,760]
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (15:0)
```
