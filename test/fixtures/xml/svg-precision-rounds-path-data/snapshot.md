## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,199|50,51|199,200]" open[42,202|43,47|200,201]/ text[202,204] attr[210,211|213,230|212,213|230,231]" open[204,233|205,209|231,232]/ text[233,235] attr[241,242|244,276|243,244|276,277]" open[235,279|236,240|277,278]/ text[279,281] attr[287,288|290,334|289,290|334,335]" open[281,337|282,286|335,336]/ text[337,339] attr[345,346|348,374|347,348|374,375]" open[339,377|340,344|375,376]/ text[377,379] attr[385,386|388,423|387,388|423,424]" open[379,426|380,384|424,425]/ text[426,428] attr[434,435|437,457|436,437|457,458]" open[428,460|429,433|458,459]/ text[460,462] attr[468,469|471,497|470,471|497,498]" open[462,500|463,467|498,499]/ text[500,502] attr[508,509|511,527|510,511|527,528]" open[502,530|503,507|528,529]/ text[530,532] attr[538,539|541,558|540,541|558,559]" open[532,561|533,537|559,560]/ text[561,563] attr[569,570|572,589|571,572|589,590]" open[563,592|564,568|590,591]/ text[592,594] attr[600,601|603,616|602,603|616,617]" open[594,619|595,599|617,618]/ text[619,621] attr[627,628|630,654|629,630|654,655]" open[621,657|622,626|655,656]/ text[657,659] attr[665,666|668,685|667,668|685,686]" open[659,688|660,664|686,687]/ text[688,690] attr[696,697|699,715|698,699|715,716]" open[690,718|691,695|716,717]/ text[718,720] attr[726,727|729,758|728,729|758,759]" open[720,761|721,725|759,760]/ text[761,763] attr[769,770|772,806|771,772|806,807]" open[763,809|764,768|807,808]/ text[809,811] attr[817,818|820,844|819,820|844,845]" open[811,847|812,816|845,846]/ text[847,849] attr[855,856|858,872|857,858|872,873]" open[849,875|850,854|873,874]/ text[875,877] attr[883,884|886,929|885,886|929,930]" open[877,932|878,882|930,931]/ text[932,934] attr[940,941|943,960|942,943|960,961]" open[934,963|935,939|961,962]/ text[963,965] attr[971,972|974,981|973,974|981,982]" open[965,984|966,970|982,983]/ text[984,986] attr[992,993|995,999|994,995|999,1000]" open[986,1002|987,991|1000,1001]/ text[1002,1004] attr[1010,1011|1013,1020|1012,1013|1020,1021]" open[1004,1023|1005,1009|1021,1022]/ text[1023,1025] attr[1031,1032|1034,1044|1033,1034|1044,1045]" open[1025,1047|1026,1030|1045,1046]/ text[1047,1049] attr[1055,1056|1058,1059|1057,1058|1059,1060]" open[1049,1062|1050,1054|1060,1061]/ text[1062,1064] attr[1070,1071|1073,1083|1072,1073|1083,1084]" open[1064,1086|1065,1069|1084,1085]/ text[1086,1088] attr[1094,1095|1097,1131|1096,1097|1131,1132]" open[1088,1134|1089,1093|1132,1133]/ text[1134,1136] attr[1142,1143|1145,1157|1144,1145|1157,1158]" open[1136,1160|1137,1141|1158,1159]/ text[1160,1162] attr[1168,1169|1171,1192|1170,1171|1192,1193]" open[1162,1195|1163,1167|1193,1194]/ text[1195,1196] close[1196,1202|1198,1201] text[1202,1203] end=1203
```

## parses: tree

```
Document[0,1203]
  childNodes: Element[0,1202] name="svg" name[1,4] content[40,1196] startTag[0,40] endTag[1196,1202]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,202] name="path" selfClosing name[43,47] content[202,202] startTag[42,202]
      attributes: Attribute[48,200] name="d" value="M 10.12345 20.98765 L 30.55555 20.98765 L 30.55555 40 l 1.0004 0.0004 C 1 2 3 4 5 6 s 1 1 2 2 z m 1 1 h 2 v 3 a 5 5 0 1 0 10.0006 10 Q 1 1 2 2 T 3 3" name[48,49] value[51,199]
    childNodes[2]: Text[202,204] value="\n\t"
    childNodes[3]: Element[204,233] name="path" selfClosing name[205,209] content[233,233] startTag[204,233]
      attributes: Attribute[210,231] name="d" value="m.1.2.3.4M5 5M6 6" name[210,211] value[213,230]
    childNodes[4]: Text[233,235] value="\n\t"
    childNodes[5]: Element[235,279] name="path" selfClosing name[236,240] content[279,279] startTag[235,279]
      attributes: Attribute[241,277] name="d" value="M1e-1 2.5e2L3 4 9.99961 -0.00004" name[241,242] value[244,276]
    childNodes[6]: Text[279,281] value="\n\t"
    childNodes[7]: Element[281,337] name="path" selfClosing name[282,286] content[337,337] startTag[281,337]
      attributes: Attribute[287,335] name="d" value="M0 0A10.5 10.5 45 1 1 -3 4.5a1 1 0 1 0 .5 .5" name[287,288] value[290,334]
    childNodes[8]: Text[337,339] value="\n\t"
    childNodes[9]: Element[339,377] name="path" selfClosing name[340,344] content[377,377] startTag[339,377]
      attributes: Attribute[345,375] name="d" value="M100 200c100 0 200 0 300 0" name[345,346] value[348,374]
    childNodes[10]: Text[377,379] value="\n\t"
    childNodes[11]: Element[379,426] name="path" selfClosing name[380,384] content[426,426] startTag[379,426]
      attributes: Attribute[385,424] name="d" value="M100 200c0 0 150 0 150 0s50 0 150 0" name[385,386] value[388,423]
    childNodes[12]: Text[426,428] value="\n\t"
    childNodes[13]: Element[428,460] name="path" selfClosing name[429,433] content[460,460] startTag[428,460]
      attributes: Attribute[434,458] name="d" value="M100 200q100 0 200 0" name[434,435] value[437,457]
    childNodes[14]: Text[460,462] value="\n\t"
    childNodes[15]: Element[462,500] name="path" selfClosing name[463,467] content[500,500] startTag[462,500]
      attributes: Attribute[468,498] name="d" value="M100 200q300 0 500 0t200 0" name[468,469] value[471,497]
    childNodes[16]: Text[500,502] value="\n\t"
    childNodes[17]: Element[502,530] name="path" selfClosing name[503,507] content[530,530] startTag[502,530]
      attributes: Attribute[508,528] name="d" value="M100 200T800 300" name[508,509] value[511,527]
    childNodes[18]: Text[530,532] value="\n\t"
    childNodes[19]: Element[532,561] name="path" selfClosing name[533,537] content[561,561] startTag[532,561]
      attributes: Attribute[538,559] name="d" value="M10 10t20 0t20 20" name[538,539] value[541,558]
    childNodes[20]: Text[561,563] value="\n\t"
    childNodes[21]: Element[563,592] name="path" selfClosing name[564,568] content[592,592] startTag[563,592]
      attributes: Attribute[569,590] name="d" value="M10 10t20 0 20 20" name[569,570] value[572,589]
    childNodes[22]: Text[592,594] value="\n\t"
    childNodes[23]: Element[594,619] name="path" selfClosing name[595,599] content[619,619] startTag[594,619]
      attributes: Attribute[600,617] name="d" value="M10 10t20 0h5" name[600,601] value[603,616]
    childNodes[24]: Text[619,621] value="\n\t"
    childNodes[25]: Element[621,657] name="path" selfClosing name[622,626] content[657,657] startTag[621,657]
      attributes: Attribute[627,655] name="d" value="M100 200a0 150 0 0050-50" name[627,628] value[630,654]
    childNodes[26]: Text[657,659] value="\n\t"
    childNodes[27]: Element[659,688] name="path" selfClosing name[660,664] content[688,688] startTag[659,688]
      attributes: Attribute[665,686] name="d" value="M0 0c-1 0 5 0 4 0" name[665,666] value[668,685]
    childNodes[28]: Text[688,690] value="\n\t"
    childNodes[29]: Element[690,718] name="path" selfClosing name[691,695] content[718,718] startTag[690,718]
      attributes: Attribute[696,716] name="d" value="M0 0c0 0 0 0 0 0" name[696,697] value[699,715]
    childNodes[30]: Text[718,720] value="\n\t"
    childNodes[31]: Element[720,761] name="path" selfClosing name[721,725] content[761,761] startTag[720,761]
      attributes: Attribute[726,759] name="d" value="M0 0 C1 1 2 2 3 3 4 4 5 5 6 6" name[726,727] value[729,758]
    childNodes[32]: Text[761,763] value="\n\t"
    childNodes[33]: Element[763,809] name="path" selfClosing name[764,768] content[809,809] startTag[763,809]
      attributes: Attribute[769,807] name="d" value="M300 125 A50 50 0 1 0 299.9999 125" name[769,770] value[772,806]
    childNodes[34]: Text[809,811] value="\n\t"
    childNodes[35]: Element[811,847] name="path" selfClosing name[812,816] content[847,847] startTag[811,847]
      attributes: Attribute[817,845] name="d" value="M300 125a50 50 0 1 0 0 0" name[817,818] value[820,844]
    childNodes[36]: Text[847,849] value="\n\t"
    childNodes[37]: Element[849,875] name="path" selfClosing name[850,854] content[875,875] startTag[849,875]
      attributes: Attribute[855,873] name="d" value="M1.5.5.5.5.5.5" name[855,856] value[858,872]
    childNodes[38]: Text[875,877] value="\n\t"
    childNodes[39]: Element[877,932] name="path" selfClosing name[878,882] content[932,932] startTag[877,932]
      attributes: Attribute[883,930] name="d" value="M0 0c2.5 0 5-.3 7.3-.8 .4-5 .5-10.1 .5-15.2" name[883,884] value[886,929]
    childNodes[40]: Text[932,934] value="\n\t"
    childNodes[41]: Element[934,963] name="path" selfClosing name[935,939] content[963,963] startTag[934,963]
      attributes: Attribute[940,961] name="d" value="M0 0l1e2 .5 .5 .5" name[940,941] value[943,960]
    childNodes[42]: Text[963,965] value="\n\t"
    childNodes[43]: Element[965,984] name="path" selfClosing name[966,970] content[984,984] startTag[965,984]
      attributes: Attribute[971,982] name="d" value="M0 0 L1" name[971,972] value[974,981]
    childNodes[44]: Text[984,986] value="\n\t"
    childNodes[45]: Element[986,1002] name="path" selfClosing name[987,991] content[1002,1002] startTag[986,1002]
      attributes: Attribute[992,1000] name="d" value="L1 1" name[992,993] value[995,999]
    childNodes[46]: Text[1002,1004] value="\n\t"
    childNodes[47]: Element[1004,1023] name="path" selfClosing name[1005,1009] content[1023,1023] startTag[1004,1023]
      attributes: Attribute[1010,1021] name="d" value="M0 0 X1" name[1010,1011] value[1013,1020]
    childNodes[48]: Text[1023,1025] value="\n\t"
    childNodes[49]: Element[1025,1047] name="path" selfClosing name[1026,1030] content[1047,1047] startTag[1025,1047]
      attributes: Attribute[1031,1045] name="d" value="M0 0 1 1 x" name[1031,1032] value[1034,1044]
    childNodes[50]: Text[1047,1049] value="\n\t"
    childNodes[51]: Element[1049,1062] name="path" selfClosing name[1050,1054] content[1062,1062] startTag[1049,1062]
      attributes: Attribute[1055,1060] name="d" value="z" name[1055,1056] value[1058,1059]
    childNodes[52]: Text[1062,1064] value="\n\t"
    childNodes[53]: Element[1064,1086] name="path" selfClosing name[1065,1069] content[1086,1086] startTag[1064,1086]
      attributes: Attribute[1070,1084] name="d" value="M0 0 1 1 #" name[1070,1071] value[1073,1083]
    childNodes[54]: Text[1086,1088] value="\n\t"
    childNodes[55]: Element[1088,1134] name="path" selfClosing name[1089,1093] content[1134,1134] startTag[1088,1134]
      attributes: Attribute[1094,1132] name="d" value="M300 125 A50 50 0 1 0 300 125.0001" name[1094,1095] value[1097,1131]
    childNodes[56]: Text[1134,1136] value="\n\t"
    childNodes[57]: Element[1136,1160] name="path" selfClosing name[1137,1141] content[1160,1160] startTag[1136,1160]
      attributes: Attribute[1142,1158] name="d" value="M0 0H5.12345" name[1142,1143] value[1145,1157]
    childNodes[58]: Text[1160,1162] value="\n\t"
    childNodes[59]: Element[1162,1195] name="path" selfClosing name[1163,1167] content[1195,1195] startTag[1162,1195]
      attributes: Attribute[1168,1193] name="d" value="M0 0Q10 10 20 0ZT40 0" name[1168,1169] value[1171,1192]
    childNodes[60]: Text[1195,1196] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path
  d="M 10.12345 20.98765 L 30.55555 20.98765 L 30.55555 40 l 1.0004 0.0004 C 1 2 3 4 5 6 s 1 1 2 2 z m 1 1 h 2 v 3 a 5 5 0 1 0 10.0006 10 Q 1 1 2 2 T 3 3"
/>
	<path d="m.1.2.3.4M5 5M6 6"/>
	<path d="M1e-1 2.5e2L3 4 9.99961 -0.00004"/>
	<path d="M0 0A10.5 10.5 45 1 1 -3 4.5a1 1 0 1 0 .5 .5"/>
	<path d="M100 200c100 0 200 0 300 0"/>
	<path d="M100 200c0 0 150 0 150 0s50 0 150 0"/>
	<path d="M100 200q100 0 200 0"/>
	<path d="M100 200q300 0 500 0t200 0"/>
	<path d="M100 200T800 300"/>
	<path d="M10 10t20 0t20 20"/>
	<path d="M10 10t20 0 20 20"/>
	<path d="M10 10t20 0h5"/>
	<path d="M100 200a0 150 0 0050-50"/>
	<path d="M0 0c-1 0 5 0 4 0"/>
	<path d="M0 0c0 0 0 0 0 0"/>
	<path d="M0 0 C1 1 2 2 3 3 4 4 5 5 6 6"/>
	<path d="M300 125 A50 50 0 1 0 299.9999 125"/>
	<path d="M300 125a50 50 0 1 0 0 0"/>
	<path d="M1.5.5.5.5.5.5"/>
	<path d="M0 0c2.5 0 5-.3 7.3-.8 .4-5 .5-10.1 .5-15.2"/>
	<path d="M0 0l1e2 .5 .5 .5"/>
	<path d="M0 0 L1"/>
	<path d="L1 1"/>
	<path d="M0 0 X1"/>
	<path d="M0 0 1 1 x"/>
	<path d="z"/>
	<path d="M0 0 1 1 #"/>
	<path d="M300 125 A50 50 0 1 0 300 125.0001"/>
	<path d="M0 0H5.12345"/>
	<path d="M0 0Q10 10 20 0ZT40 0"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":3}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10.123 20.988h20.433V40h1C1 2 3 4 5 6l2 2zm1 1h2v3a5 5 0 1010.001 10Q1 1 2 2l1 1"/><path d="m6 6"/><path d="M.1 250 3 4l7-4"/><path d="M0 0a10.5 10.5 45 11-3 4.5 1 1 0 10.5.5"/><path d="m100 200"/><path d="M100 200h150 150"/><path d="m100 200"/><path d="M100 200h500 200"/><path d="m100 200"/><path d="M10 10t20 0 20 20"/><path d="M10 10t20 0 20 20"/><path d="M10 10h20 5"/><path d="m100 200"/><path d="M0 0c-1 0 5 0 4 0"/><path d="m0 0"/><path d="M0 0l3 3 3 3"/><path d="M300 125a50 50 0 10-.0001 0"/><path d="m300 125"/><path d="m1.5.5"/><path d="M0 0c2.5 0 5-.3 7.3-.8.4-5 .5-10.1.5-15.2"/><path d="M0 0l100 .5.5.5"/><path d="M0 0 L1"/><path d="L1 1"/><path d="M0 0 X1"/><path d="M0 0 1 1 x"/><path d="z"/><path d="M0 0 1 1 #"/><path d="M300 125a50 50 0 100 .0001"/><path d="m0 0"/><path d="M0 0q10 10 20 0zh40"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M 10.12345 20.98765 L 30.55555 20.98765 L 30.55555 40 l 1.0004 0.0004 C 1 2 3 4 5 6 s 1 1 2 2 z m 1 1 h 2 v 3 a 5 5 0 1 0 10.0006 10 Q 1 1 2 2 T 3 3"/>
	<path d="m.1.2.3.4M5 5M6 6"/>
	<path d="M1e-1 2.5e2L3 4 9.99961 -0.00004"/>
	<path d="M0 0A10.5 10.5 45 1 1 -3 4.5a1 1 0 1 0 .5 .5"/>
	<path d="M100 200c100 0 200 0 300 0"/>
	<path d="M100 200c0 0 150 0 150 0s50 0 150 0"/>
	<path d="M100 200q100 0 200 0"/>
	<path d="M100 200q300 0 500 0t200 0"/>
	<path d="M100 200T800 300"/>
	<path d="M10 10t20 0t20 20"/>
	<path d="M10 10t20 0 20 20"/>
	<path d="M10 10t20 0h5"/>
	<path d="M100 200a0 150 0 0050-50"/>
	<path d="M0 0c-1 0 5 0 4 0"/>
	<path d="M0 0c0 0 0 0 0 0"/>
	<path d="M0 0 C1 1 2 2 3 3 4 4 5 5 6 6"/>
	<path d="M300 125 A50 50 0 1 0 299.9999 125"/>
	<path d="M300 125a50 50 0 1 0 0 0"/>
	<path d="M1.5.5.5.5.5.5"/>
	<path d="M0 0c2.5 0 5-.3 7.3-.8 .4-5 .5-10.1 .5-15.2"/>
	<path d="M0 0l1e2 .5 .5 .5"/>
	<path d="M0 0 L1"/>
	<path d="L1 1"/>
	<path d="M0 0 X1"/>
	<path d="M0 0 1 1 x"/>
	<path d="z"/>
	<path d="M0 0 1 1 #"/>
	<path d="M300 125 A50 50 0 1 0 300 125.0001"/>
	<path d="M0 0H5.12345"/>
	<path d="M0 0Q10 10 20 0ZT40 0"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M 10.12345 20.98765 L 30.55555 20.98765 L 30.55555 40 l 1.0004 0.0004 C 1 2 3 4 5 6 s 1 1 2 2 z m 1 1 h 2 v 3 a 5 5 0 1 0 10.0006 10 Q 1 1 2 2 T 3 3"/>
	<path d="m.1.2.3.4M5 5M6 6"/>
	<path d="M1e-1 2.5e2L3 4 9.99961 -0.00004"/>
	<path d="M0 0A10.5 10.5 45 1 1 -3 4.5a1 1 0 1 0 .5 .5"/>
	<path d="M100 200c100 0 200 0 300 0"/>
	<path d="M100 200c0 0 150 0 150 0s50 0 150 0"/>
	<path d="M100 200q100 0 200 0"/>
	<path d="M100 200q300 0 500 0t200 0"/>
	<path d="M100 200T800 300"/>
	<path d="M10 10t20 0t20 20"/>
	<path d="M10 10t20 0 20 20"/>
	<path d="M10 10t20 0h5"/>
	<path d="M100 200a0 150 0 0050-50"/>
	<path d="M0 0c-1 0 5 0 4 0"/>
	<path d="M0 0c0 0 0 0 0 0"/>
	<path d="M0 0 C1 1 2 2 3 3 4 4 5 5 6 6"/>
	<path d="M300 125 A50 50 0 1 0 299.9999 125"/>
	<path d="M300 125a50 50 0 1 0 0 0"/>
	<path d="M1.5.5.5.5.5.5"/>
	<path d="M0 0c2.5 0 5-.3 7.3-.8 .4-5 .5-10.1 .5-15.2"/>
	<path d="M0 0l1e2 .5 .5 .5"/>
	<path d="M0 0 L1"/>
	<path d="L1 1"/>
	<path d="M0 0 X1"/>
	<path d="M0 0 1 1 x"/>
	<path d="z"/>
	<path d="M0 0 1 1 #"/>
	<path d="M300 125 A50 50 0 1 0 300 125.0001"/>
	<path d="M0 0H5.12345"/>
	<path d="M0 0Q10 10 20 0ZT40 0"/>
</svg>

```
