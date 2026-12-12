## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,63] attr[69,70|72,96|71,72|96,97]" open[63,99|64,68|97,98]/ text[99,100] attr[106,107|109,134|108,109|134,135]" open[100,137|101,105|135,136]/ text[137,138] attr[144,145|147,172|146,147|172,173]" open[138,175|139,143|173,174]/ text[175,176] attr[182,183|185,210|184,185|210,211]" open[176,213|177,181|211,212]/ text[213,214] attr[220,221|223,248|222,223|248,249]" open[214,251|215,219|249,250]/ text[251,252] attr[258,259|261,270|260,261|270,271]" attr[272,278|280,283|279,280|283,284]" attr[285,297|299,301|298,299|301,302]" open[252,304|253,257|302,303]/ text[304,305] attr[311,312|314,323|313,314|323,324]" attr[325,331|333,336|332,333|336,337]" open[305,339|306,310|337,338]/ text[339,340] attr[346,348|350,351|349,350|351,352]" attr[353,354|356,365|355,356|365,366]" open[340,368|341,345|366,367]/ text[368,369] attr[372,381|383,397|382,383|397,398]" open[369,399|370,371] attr[405,406|408,418|407,408|418,419]" open[399,421|400,404|419,420]/ close[421,425|423,424] text[425,426] attr[429,435|437,444|436,437|444,445]" open[426,446|427,428] attr[452,453|455,465|454,455|465,466]" open[446,468|447,451|466,467]/ close[468,472|470,471] text[472,473] attr[476,482|484,487|483,484|487,488]" attr[489,501|503,505|502,503|505,506]" open[473,507|474,475] attr[513,514|516,525|515,516|525,526]" open[507,528|508,512|526,527]/ close[528,532|530,531] text[532,533] attr[539,540|542,568|541,542|568,569]" open[533,571|534,538|569,570]/ text[571,572] attr[578,579|581,603|580,581|603,604]" open[572,606|573,577|604,605]/ text[606,607] attr[613,614|616,644|615,616|644,645]" open[607,647|608,612|645,646]/ text[647,648] attr[654,655|657,717|656,657|717,718]" open[648,720|649,653|718,719]/ text[720,721] attr[727,728|730,746|729,730|746,747]" attr[748,758|760,767|759,760|767,768]" open[721,770|722,726|768,769]/ text[770,771] attr[777,778|780,796|779,780|796,797]" attr[798,803|805,819|804,805|819,820]" open[771,822|772,776|820,821]/ text[822,823] attr[829,830|832,841|831,832|841,842]" open[823,844|824,828|842,843]/ text[844,845] attr[851,852|854,855|853,854|855,856]" open[845,858|846,850|856,857]/ text[858,859] attr[865,866|868,886|867,868|886,887]" open[859,889|860,864|887,888]/ text[889,890] attr[896,897|899,916|898,899|916,917]" open[890,919|891,895|917,918]/ text[919,920] attr[926,927|929,951|928,929|951,952]" open[920,954|921,925|952,953]/ text[954,955] attr[961,962|964,973|963,964|973,974]" open[955,976|956,960|974,975]/ text[976,977] attr[983,984|986,986|985,986|986,987]" open[977,989|978,982|987,988]/ text[989,990] open[990,997|991,995|995,996]/ text[997,998] open[998,1001|999,1000] attr[1007,1008|1010,1020|1009,1010|1020,1021]" open[1001,1023|1002,1006|1021,1022]/ close[1023,1027|1025,1026] text[1027,1028] attr[1034,1035|1037,1042|1036,1037|1042,1043]" open[1028,1045|1029,1033|1043,1044]/ text[1045,1046] attr[1052,1053|1055,1067|1054,1055|1067,1068]" open[1046,1070|1047,1051|1068,1069]/ text[1070,1071] attr[1077,1078|1080,1089|1079,1080|1089,1090]" attr[1091,1097|1099,1102|1098,1099|1102,1103]" attr[1104,1121|1123,1125|1122,1123|1125,1126]" attr[1127,1139|1141,1142|1140,1141|1142,1143]" open[1071,1145|1072,1076|1143,1144]/ text[1145,1146] attr[1152,1153|1155,1164|1154,1155|1164,1165]" attr[1166,1172|1174,1177|1173,1174|1177,1178]" attr[1179,1191|1193,1196|1192,1193|1196,1197]" open[1146,1199|1147,1151|1197,1198]/ text[1199,1200] close[1200,1206|1202,1205] text[1206,1207] end=1207
```

## parses: tree

```
Document[0,1207]
  childNodes: Element[0,1206] name="svg" name[1,4] content[62,1200] startTag[0,62] endTag[1200,1206]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,63] value="\n"
    childNodes[1]: Element[63,99] name="path" selfClosing name[64,68] content[99,99] startTag[63,99]
      attributes: Attribute[69,97] name="d" value="M10 10 h 80 v 80 h -80 z" name[69,70] value[72,96]
    childNodes[2]: Text[99,100] value="\n"
    childNodes[3]: Element[100,137] name="path" selfClosing name[101,105] content[137,137] startTag[100,137]
      attributes: Attribute[106,135] name="d" value="M10 -90 h 80 v 80 h -80 z" name[106,107] value[109,134]
    childNodes[4]: Text[137,138] value="\n"
    childNodes[5]: Element[138,175] name="path" selfClosing name[139,143] content[175,175] startTag[138,175]
      attributes: Attribute[144,173] name="d" value="M110 10 h 80 v 80 h -80 z" name[144,145] value[147,172]
    childNodes[6]: Text[175,176] value="\n"
    childNodes[7]: Element[176,213] name="path" selfClosing name[177,181] content[213,213] startTag[176,213]
      attributes: Attribute[182,211] name="d" value="M10 110 h 80 v 80 h -80 z" name[182,183] value[185,210]
    childNodes[8]: Text[213,214] value="\n"
    childNodes[9]: Element[214,251] name="path" selfClosing name[215,219] content[251,251] startTag[214,251]
      attributes: Attribute[220,249] name="d" value="M-90 10 h 80 v 80 h -80 z" name[220,221] value[223,248]
    childNodes[10]: Text[251,252] value="\n"
    childNodes[11]: Element[252,304] name="path" selfClosing name[253,257] content[304,304] startTag[252,304]
      attributes[0]: Attribute[258,271] name="d" value="M-10 50h5" name[258,259] value[261,270]
      attributes[1]: Attribute[272,284] name="stroke" value="red" name[272,278] value[280,283]
      attributes[2]: Attribute[285,302] name="stroke-width" value="20" name[285,297] value[299,301]
    childNodes[12]: Text[304,305] value="\n"
    childNodes[13]: Element[305,339] name="path" selfClosing name[306,310] content[339,339] startTag[305,339]
      attributes[0]: Attribute[311,324] name="d" value="M-10 50h5" name[311,312] value[314,323]
      attributes[1]: Attribute[325,337] name="stroke" value="red" name[325,331] value[333,336]
    childNodes[14]: Text[339,340] value="\n"
    childNodes[15]: Element[340,368] name="path" selfClosing name[341,345] content[368,368] startTag[340,368]
      attributes[0]: Attribute[346,352] name="id" value="a" name[346,348] value[350,351]
      attributes[1]: Attribute[353,366] name="d" value="M-90 10h1" name[353,354] value[356,365]
    childNodes[16]: Text[368,369] value="\n"
    childNodes[17]: Element[369,425] name="g" name[370,371] content[399,421] startTag[369,399] endTag[421,425]
      attributes: Attribute[372,398] name="transform" value="translate(200)" name[372,381] value[383,397]
      childNodes: Element[399,421] name="path" selfClosing name[400,404] content[421,421] startTag[399,421]
        attributes: Attribute[405,419] name="d" value="M-150 10h1" name[405,406] value[408,418]
    childNodes[18]: Text[425,426] value="\n"
    childNodes[19]: Element[426,472] name="g" name[427,428] content[446,468] startTag[426,446] endTag[468,472]
      attributes: Attribute[429,445] name="filter" value="url(#f)" name[429,435] value[437,444]
      childNodes: Element[446,468] name="path" selfClosing name[447,451] content[468,468] startTag[446,468]
        attributes: Attribute[452,466] name="d" value="M-150 10h1" name[452,453] value[455,465]
    childNodes[20]: Text[472,473] value="\n"
    childNodes[21]: Element[473,532] name="g" name[474,475] content[507,528] startTag[473,507] endTag[528,532]
      attributes[0]: Attribute[476,488] name="stroke" value="red" name[476,482] value[484,487]
      attributes[1]: Attribute[489,506] name="stroke-width" value="40" name[489,501] value[503,505]
      childNodes: Element[507,528] name="path" selfClosing name[508,512] content[528,528] startTag[507,528]
        attributes: Attribute[513,526] name="d" value="M-30 50h5" name[513,514] value[516,525]
    childNodes[22]: Text[532,533] value="\n"
    childNodes[23]: Element[533,571] name="path" selfClosing name[534,538] content[571,571] startTag[533,571]
      attributes: Attribute[539,569] name="d" value="M-50 50A30 30 0 0 1 -45 55" name[539,540] value[542,568]
    childNodes[24]: Text[571,572] value="\n"
    childNodes[25]: Element[572,606] name="path" selfClosing name[573,577] content[606,606] startTag[572,606]
      attributes: Attribute[578,604] name="d" value="M-50 50a30 30 0 0110 0" name[578,579] value[581,603]
    childNodes[26]: Text[606,607] value="\n"
    childNodes[27]: Element[607,647] name="path" selfClosing name[608,612] content[647,647] startTag[607,647]
      attributes: Attribute[613,645] name="d" value="M-30 50s 1 1 2 2t3 3q1 1 2 2" name[613,614] value[616,644]
    childNodes[28]: Text[647,648] value="\n"
    childNodes[29]: Element[648,720] name="path" selfClosing name[649,653] content[720,720] startTag[648,720]
      attributes: Attribute[654,718] name="d" value="M-30 50S-29 51-28 52T-25 55Q-24 56-23 57C-22 58-21 59-20 60Z" name[654,655] value[657,717]
    childNodes[30]: Text[720,721] value="\n"
    childNodes[31]: Element[721,770] name="path" selfClosing name[722,726] content[770,770] startTag[721,770]
      attributes[0]: Attribute[727,747] name="d" value="M-30 50s 1 1 2 2" name[727,728] value[730,746]
      attributes[1]: Attribute[748,768] name="marker-end" value="url(#m)" name[748,758] value[760,767]
    childNodes[32]: Text[770,771] value="\n"
    childNodes[33]: Element[771,822] name="path" selfClosing name[772,776] content[822,822] startTag[771,822]
      attributes[0]: Attribute[777,797] name="d" value="M-30 50s 1 1 2 2" name[777,778] value[780,796]
      attributes[1]: Attribute[798,820] name="style" value="transform:none" name[798,803] value[805,819]
    childNodes[34]: Text[822,823] value="\n"
    childNodes[35]: Element[823,844] name="path" selfClosing name[824,828] content[844,844] startTag[823,844]
      attributes: Attribute[829,842] name="d" value="M-30 50 x" name[829,830] value[832,841]
    childNodes[36]: Text[844,845] value="\n"
    childNodes[37]: Element[845,858] name="path" selfClosing name[846,850] content[858,858] startTag[845,858]
      attributes: Attribute[851,856] name="d" value="z" name[851,852] value[854,855]
    childNodes[38]: Text[858,859] value="\n"
    childNodes[39]: Element[859,889] name="path" selfClosing name[860,864] content[889,889] startTag[859,889]
      attributes: Attribute[865,887] name="d" value="M-30 50z m1 1l1 1z" name[865,866] value[868,886]
    childNodes[40]: Text[889,890] value="\n"
    childNodes[41]: Element[890,919] name="path" selfClosing name[891,895] content[919,919] startTag[890,919]
      attributes: Attribute[896,917] name="d" value="M-30 50l-1 -1e400" name[896,897] value[899,916]
    childNodes[42]: Text[919,920] value="\n"
    childNodes[43]: Element[920,954] name="path" selfClosing name[921,925] content[954,954] startTag[920,954]
      attributes: Attribute[926,952] name="d" value="M-30 50 a1 1 0 2 0 1 1" name[926,927] value[929,951]
    childNodes[44]: Text[954,955] value="\n"
    childNodes[45]: Element[955,976] name="path" selfClosing name[956,960] content[976,976] startTag[955,976]
      attributes: Attribute[961,974] name="d" value="M-30 50 h" name[961,962] value[964,973]
    childNodes[46]: Text[976,977] value="\n"
    childNodes[47]: Element[977,989] name="path" selfClosing name[978,982] content[989,989] startTag[977,989]
      attributes: Attribute[983,987] name="d" name[983,984] value[986,986]
    childNodes[48]: Text[989,990] value="\n"
    childNodes[49]: Element[990,997] name="path" selfClosing name[991,995] content[997,997] startTag[990,997]
    childNodes[50]: Text[997,998] value="\n"
    childNodes[51]: Element[998,1027] name="a" name[999,1000] content[1001,1023] startTag[998,1001] endTag[1023,1027]
      childNodes: Element[1001,1023] name="path" selfClosing name[1002,1006] content[1023,1023] startTag[1001,1023]
        attributes: Attribute[1007,1021] name="d" value="M-150 10h1" name[1007,1008] value[1010,1020]
    childNodes[52]: Text[1027,1028] value="\n"
    childNodes[53]: Element[1028,1045] name="path" selfClosing name[1029,1033] content[1045,1045] startTag[1028,1045]
      attributes: Attribute[1034,1043] name="d" value="10 10" name[1034,1035] value[1037,1042]
    childNodes[54]: Text[1045,1046] value="\n"
    childNodes[55]: Element[1046,1070] name="path" selfClosing name[1047,1051] content[1070,1070] startTag[1046,1070]
      attributes: Attribute[1052,1068] name="d" value="M-30 50z 5 5" name[1052,1053] value[1055,1067]
    childNodes[56]: Text[1070,1071] value="\n"
    childNodes[57]: Element[1071,1145] name="path" selfClosing name[1072,1076] content[1145,1145] startTag[1071,1145]
      attributes[0]: Attribute[1077,1090] name="d" value="M-30 50h5" name[1077,1078] value[1080,1089]
      attributes[1]: Attribute[1091,1103] name="stroke" value="red" name[1091,1097] value[1099,1102]
      attributes[2]: Attribute[1104,1126] name="stroke-miterlimit" value="10" name[1104,1121] value[1123,1125]
      attributes[3]: Attribute[1127,1143] name="stroke-width" value="8" name[1127,1139] value[1141,1142]
    childNodes[58]: Text[1145,1146] value="\n"
    childNodes[59]: Element[1146,1199] name="path" selfClosing name[1147,1151] content[1199,1199] startTag[1146,1199]
      attributes[0]: Attribute[1152,1165] name="d" value="M-30 50h5" name[1152,1153] value[1155,1164]
      attributes[1]: Attribute[1166,1178] name="stroke" value="red" name[1166,1172] value[1174,1177]
      attributes[2]: Attribute[1179,1197] name="stroke-width" value="1em" name[1179,1191] value[1193,1196]
    childNodes[60]: Text[1199,1200] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<path d="M10 10 h 80 v 80 h -80 z"/>
<path d="M10 -90 h 80 v 80 h -80 z"/>
<path d="M110 10 h 80 v 80 h -80 z"/>
<path d="M10 110 h 80 v 80 h -80 z"/>
<path d="M-90 10 h 80 v 80 h -80 z"/>
<path d="M-10 50h5" stroke="red" stroke-width="20"/>
<path d="M-10 50h5" stroke="red"/>
<path id="a" d="M-90 10h1"/>
<g transform="translate(200)"><path d="M-150 10h1"/></g>
<g filter="url(#f)"><path d="M-150 10h1"/></g>
<g stroke="red" stroke-width="40"><path d="M-30 50h5"/></g>
<path d="M-50 50A30 30 0 0 1 -45 55"/>
<path d="M-50 50a30 30 0 0110 0"/>
<path d="M-30 50s 1 1 2 2t3 3q1 1 2 2"/>
<path d="M-30 50S-29 51-28 52T-25 55Q-24 56-23 57C-22 58-21 59-20 60Z"/>
<path d="M-30 50s 1 1 2 2" marker-end="url(#m)"/>
<path d="M-30 50s 1 1 2 2" style="transform:none"/>
<path d="M-30 50 x"/>
<path d="z"/>
<path d="M-30 50z m1 1l1 1z"/>
<path d="M-30 50l-1 -1e400"/>
<path d="M-30 50 a1 1 0 2 0 1 1"/>
<path d="M-30 50 h"/>
<path d=""/>
<path/>
<a><path d="M-150 10h1"/></a>
<path d="10 10"/>
<path d="M-30 50z 5 5"/>
<path d="M-30 50h5" stroke="red" stroke-miterlimit="10" stroke-width="8"/>
<path d="M-30 50h5" stroke="red" stroke-width="1em"/>
</svg>
```

## prints {"mode":"minify","removeOffCanvasSvgPaths":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<path d="M10 10 h 80 v 80 h -80 z"/>




<path d="M-10 50h5" stroke="red" stroke-width="20"/>

<path id="a" d="M-90 10h1"/>
<g transform="translate(200)"><path d="M-150 10h1"/></g>
<g filter="url(#f)"><path d="M-150 10h1"/></g>
<g stroke="red" stroke-width="40"><path d="M-30 50h5"/></g>
<path d="M-50 50A30 30 0 0 1 -45 55"/>
<path d="M-50 50a30 30 0 0110 0"/>


<path d="M-30 50s 1 1 2 2" marker-end="url(#m)"/>
<path d="M-30 50s 1 1 2 2" style="transform:none"/>
<path d="M-30 50 x"/>
<path d="z"/>

<path d="M-30 50l-1 -1e400"/>
<path d="M-30 50 a1 1 0 2 0 1 1"/>
<path d="M-30 50 h"/>
<path d=""/>
<path/>
<a><path d="M-150 10h1"/></a>
<path d="10 10"/>
<path d="M-30 50z 5 5"/>
<path d="M-30 50h5" stroke="red" stroke-miterlimit="10" stroke-width="8"/>
<path d="M-30 50h5" stroke="red" stroke-width="1em"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<path d="M10 10 h 80 v 80 h -80 z"/>
<path d="M10 -90 h 80 v 80 h -80 z"/>
<path d="M110 10 h 80 v 80 h -80 z"/>
<path d="M10 110 h 80 v 80 h -80 z"/>
<path d="M-90 10 h 80 v 80 h -80 z"/>
<path d="M-10 50h5" stroke="red" stroke-width="20"/>
<path d="M-10 50h5" stroke="red"/>
<path id="a" d="M-90 10h1"/>
<g transform="translate(200)"><path d="M-150 10h1"/></g>
<g filter="url(#f)"><path d="M-150 10h1"/></g>
<g stroke="red" stroke-width="40"><path d="M-30 50h5"/></g>
<path d="M-50 50A30 30 0 0 1 -45 55"/>
<path d="M-50 50a30 30 0 0110 0"/>
<path d="M-30 50s 1 1 2 2t3 3q1 1 2 2"/>
<path d="M-30 50S-29 51-28 52T-25 55Q-24 56-23 57C-22 58-21 59-20 60Z"/>
<path d="M-30 50s 1 1 2 2" marker-end="url(#m)"/>
<path d="M-30 50s 1 1 2 2" style="transform:none"/>
<path d="M-30 50 x"/>
<path d="z"/>
<path d="M-30 50z m1 1l1 1z"/>
<path d="M-30 50l-1 -1e400"/>
<path d="M-30 50 a1 1 0 2 0 1 1"/>
<path d="M-30 50 h"/>
<path d=""/>
<path/>
<a><path d="M-150 10h1"/></a>
<path d="10 10"/>
<path d="M-30 50z 5 5"/>
<path d="M-30 50h5" stroke="red" stroke-miterlimit="10" stroke-width="8"/>
<path d="M-30 50h5" stroke="red" stroke-width="1em"/>
</svg>

```
