## tokenizes: tokens

```
attr[8,12|14,20|13,14|20,21]" open[0,22|1,7] text[22,36] close[36,45|38,44] text[45,46] attr[54,58|60,66|59,60|66,67]" attr[68,76|-1,-1] open[46,77|47,53] text[77,91] close[91,100|93,99] text[100,101] attr[109,113|115,121|114,115|121,122]" attr[123,131|133,133|132,133|133,134]" open[101,135|102,108] text[135,149] close[149,158|151,157] text[158,159] attr[167,171|173,179|172,173|179,180]" attr[181,189|191,199|190,191|199,200]" open[159,201|160,166] text[201,215] close[215,224|217,223] text[224,225] attr[233,237|239,245|238,239|245,246]" attr[247,255|256,260] open[225,261|226,232] text[261,298] close[298,307|300,306] text[307,308] attr[316,320|322,328|321,322|328,329]" attr[330,338|340,344|339,340|344,345]' open[308,346|309,315] text[346,383] close[383,392|385,391] text[392,393] attr[401,405|407,413|406,407|413,414]" attr[415,423|425,429|424,425|429,430]" open[393,431|394,400] text[431,468] close[468,477|470,476] text[477,478] attr[486,490|492,498|491,492|498,499]" attr[500,508|509,514] open[478,515|479,485] text[515,552] close[552,561|554,560] text[561,562] attr[570,574|576,582|575,576|582,583]" attr[584,592|594,599|593,594|599,600]" open[562,601|563,569] text[601,638] close[638,647|640,646] text[647,648] attr[656,660|662,668|661,662|668,669]" attr[670,678|680,685|679,680|685,686]' open[648,687|649,655] text[687,724] close[724,733|726,732] text[733,734] attr[742,746|748,754|747,748|754,755]" attr[756,764|765,770] open[734,771|735,741] text[771,808] close[808,817|810,816] text[817,818] attr[826,830|832,838|831,832|838,839]" attr[840,848|850,855|849,850|855,856]' open[818,857|819,825] text[857,894] close[894,903|896,902] text[903,904] attr[912,916|918,924|917,918|924,925]" attr[926,934|936,941|935,936|941,942]" open[904,943|905,911] text[943,980] close[980,989|982,988] text[989,990] attr[997,1001|1003,1011|1002,1003|1011,1012]" attr[1013,1020|-1,-1] attr[1021,1029|-1,-1] attr[1030,1034|1036,1042|1035,1036|1042,1043]" open[990,1044|991,996] text[1044,1045] attr[1052,1056|1058,1066|1057,1058|1066,1067]" attr[1068,1075|1077,1084|1076,1077|1084,1085]" attr[1086,1094|1096,1104|1095,1096|1104,1105]" attr[1106,1110|1112,1118|1111,1112|1118,1119]" open[1045,1120|1046,1051] text[1120,1121] attr[1128,1132|1134,1142|1133,1134|1142,1143]' attr[1144,1151|1153,1153|1152,1153|1153,1154]" attr[1155,1163|1165,1165|1164,1165|1165,1166]" attr[1167,1171|1172,1178] open[1121,1180|1122,1127] text[1180,1181] attr[1186,1190|1192,1192|1191,1192|1192,1193]" open[1181,1194|1182,1185] close[1194,1200|1196,1199] text[1200,1201] end=1201
```

## parses: tree

```
Document[0,1201]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,45] name="button" name[1,7] content[22,36] startTag[0,22] endTag[36,45]
        attributes: Attribute[8,21] name="type" value="submit" name[8,12] value[14,20]
        childNodes: Text[22,36] value="This is valid."
      childNodes[1]: Text[45,46] value="\n"
      childNodes[2]: Element[46,100] name="button" name[47,53] content[77,91] startTag[46,77] endTag[91,100]
        attributes[0]: Attribute[54,67] name="type" value="submit" name[54,58] value[60,66]
        attributes[1]: Attribute[68,76] name="disabled" name[68,76]
        childNodes: Text[77,91] value="This is valid."
      childNodes[3]: Text[100,101] value="\n"
      childNodes[4]: Element[101,158] name="button" name[102,108] content[135,149] startTag[101,135] endTag[149,158]
        attributes[0]: Attribute[109,122] name="type" value="submit" name[109,113] value[115,121]
        attributes[1]: Attribute[123,134] name="disabled" name[123,131] value[133,133]
        childNodes: Text[135,149] value="This is valid."
      childNodes[5]: Text[158,159] value="\n"
      childNodes[6]: Element[159,224] name="button" name[160,166] content[201,215] startTag[159,201] endTag[215,224]
        attributes[0]: Attribute[167,180] name="type" value="submit" name[167,171] value[173,179]
        attributes[1]: Attribute[181,200] name="disabled" value="disabled" name[181,189] value[191,199]
        childNodes: Text[201,215] value="This is valid."
      childNodes[7]: Text[224,225] value="\n"
      childNodes[8]: Element[225,307] name="button" name[226,232] content[261,298] startTag[225,261] endTag[298,307]
        attributes[0]: Attribute[233,246] name="type" value="submit" name[233,237] value[239,245]
        attributes[1]: Attribute[247,260] name="disabled" value="true" name[247,255] value[256,260]
        childNodes: Text[261,298] value="This is valid. This will be disabled."
      childNodes[9]: Text[307,308] value="\n"
      childNodes[10]: Element[308,392] name="button" name[309,315] content[346,383] startTag[308,346] endTag[383,392]
        attributes[0]: Attribute[316,329] name="type" value="submit" name[316,320] value[322,328]
        attributes[1]: Attribute[330,345] name="disabled" value="true" name[330,338] value[340,344]
        childNodes: Text[346,383] value="This is valid. This will be disabled."
      childNodes[11]: Text[392,393] value="\n"
      childNodes[12]: Element[393,477] name="button" name[394,400] content[431,468] startTag[393,431] endTag[468,477]
        attributes[0]: Attribute[401,414] name="type" value="submit" name[401,405] value[407,413]
        attributes[1]: Attribute[415,430] name="disabled" value="true" name[415,423] value[425,429]
        childNodes: Text[431,468] value="This is valid. This will be disabled."
      childNodes[13]: Text[477,478] value="\n"
      childNodes[14]: Element[478,561] name="button" name[479,485] content[515,552] startTag[478,515] endTag[552,561]
        attributes[0]: Attribute[486,499] name="type" value="submit" name[486,490] value[492,498]
        attributes[1]: Attribute[500,514] name="disabled" value="false" name[500,508] value[509,514]
        childNodes: Text[515,552] value="This is valid. This will be disabled."
      childNodes[15]: Text[561,562] value="\n"
      childNodes[16]: Element[562,647] name="button" name[563,569] content[601,638] startTag[562,601] endTag[638,647]
        attributes[0]: Attribute[570,583] name="type" value="submit" name[570,574] value[576,582]
        attributes[1]: Attribute[584,600] name="disabled" value="false" name[584,592] value[594,599]
        childNodes: Text[601,638] value="This is valid. This will be disabled."
      childNodes[17]: Text[647,648] value="\n"
      childNodes[18]: Element[648,733] name="button" name[649,655] content[687,724] startTag[648,687] endTag[724,733]
        attributes[0]: Attribute[656,669] name="type" value="submit" name[656,660] value[662,668]
        attributes[1]: Attribute[670,686] name="disabled" value="false" name[670,678] value[680,685]
        childNodes: Text[687,724] value="This is valid. This will be disabled."
      childNodes[19]: Text[733,734] value="\n"
      childNodes[20]: Element[734,817] name="button" name[735,741] content[771,808] startTag[734,771] endTag[808,817]
        attributes[0]: Attribute[742,755] name="type" value="submit" name[742,746] value[748,754]
        attributes[1]: Attribute[756,770] name="disabled" value="hahah" name[756,764] value[765,770]
        childNodes: Text[771,808] value="This is valid. This will be disabled."
      childNodes[21]: Text[817,818] value="\n"
      childNodes[22]: Element[818,903] name="button" name[819,825] content[857,894] startTag[818,857] endTag[894,903]
        attributes[0]: Attribute[826,839] name="type" value="submit" name[826,830] value[832,838]
        attributes[1]: Attribute[840,856] name="disabled" value="hahah" name[840,848] value[850,855]
        childNodes: Text[857,894] value="This is valid. This will be disabled."
      childNodes[23]: Text[903,904] value="\n"
      childNodes[24]: Element[904,989] name="button" name[905,911] content[943,980] startTag[904,943] endTag[980,989]
        attributes[0]: Attribute[912,925] name="type" value="submit" name[912,916] value[918,924]
        attributes[1]: Attribute[926,942] name="disabled" value="hahah" name[926,934] value[936,941]
        childNodes: Text[943,980] value="This is valid. This will be disabled."
      childNodes[25]: Text[989,990] value="\n"
      childNodes[26]: Element[990,1044] name="input" selfClosing name[991,996] content[1044,1044] startTag[990,1044]
        attributes[0]: Attribute[997,1012] name="type" value="checkbox" name[997,1001] value[1003,1011]
        attributes[1]: Attribute[1013,1020] name="checked" name[1013,1020]
        attributes[2]: Attribute[1021,1029] name="disabled" name[1021,1029]
        attributes[3]: Attribute[1030,1043] name="name" value="cheese" name[1030,1034] value[1036,1042]
      childNodes[27]: Text[1044,1045] value="\n"
      childNodes[28]: Element[1045,1120] name="input" selfClosing name[1046,1051] content[1120,1120] startTag[1045,1120]
        attributes[0]: Attribute[1052,1067] name="type" value="checkbox" name[1052,1056] value[1058,1066]
        attributes[1]: Attribute[1068,1085] name="checked" value="checked" name[1068,1075] value[1077,1084]
        attributes[2]: Attribute[1086,1105] name="disabled" value="disabled" name[1086,1094] value[1096,1104]
        attributes[3]: Attribute[1106,1119] name="name" value="cheese" name[1106,1110] value[1112,1118]
      childNodes[29]: Text[1120,1121] value="\n"
      childNodes[30]: Element[1121,1180] name="input" selfClosing name[1122,1127] content[1180,1180] startTag[1121,1180]
        attributes[0]: Attribute[1128,1143] name="type" value="checkbox" name[1128,1132] value[1134,1142]
        attributes[1]: Attribute[1144,1154] name="checked" name[1144,1151] value[1153,1153]
        attributes[2]: Attribute[1155,1166] name="disabled" name[1155,1163] value[1165,1165]
        attributes[3]: Attribute[1167,1178] name="name" value="cheese" name[1167,1171] value[1172,1178]
      childNodes[31]: Text[1180,1181] value="\n"
      childNodes[32]: Element[1181,1200] name="div" name[1182,1185] content[1194,1194] startTag[1181,1194] endTag[1194,1200]
        attributes: Attribute[1186,1193] name="lang" name[1186,1190] value[1192,1192]
      childNodes[33]: Text[1200,1201] value="\n"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button type="submit">This is valid.</button>
<button type="submit" disabled>This is valid.</button>
<button type="submit" disabled="">This is valid.</button>
<button type="submit" disabled="disabled">This is valid.</button>
<button type="submit" disabled="true"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="true"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="true"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="false"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="false"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="false"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="hahah"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="hahah"
  >This is valid. This will be disabled.</button
>
<button type="submit" disabled="hahah"
  >This is valid. This will be disabled.</button
>
<input type="checkbox" checked disabled name="cheese" />
<input type="checkbox" checked="checked" disabled="disabled" name="cheese" />
<input type="checkbox" checked="" disabled="" name="cheese" />
<div lang=""></div>

```

## prints {"mode":"minify"}: code

```
<button type=submit>This is valid.</button>
<button type=submit disabled>This is valid.</button>
<button type=submit disabled>This is valid.</button>
<button type=submit disabled>This is valid.</button>
<button type=submit disabled=true>This is valid. This will be disabled.</button>
<button type=submit disabled=true>This is valid. This will be disabled.</button>
<button type=submit disabled=true>This is valid. This will be disabled.</button>
<button type=submit disabled=false>This is valid. This will be disabled.</button>
<button type=submit disabled=false>This is valid. This will be disabled.</button>
<button type=submit disabled=false>This is valid. This will be disabled.</button>
<button type=submit disabled=hahah>This is valid. This will be disabled.</button>
<button type=submit disabled=hahah>This is valid. This will be disabled.</button>
<button type=submit disabled=hahah>This is valid. This will be disabled.</button>
<input type=checkbox checked disabled name=cheese>
<input type=checkbox checked disabled name=cheese>
<input type=checkbox checked disabled name=cheese>
<div lang></div>

```

## prints {"mode":"copy"}: code

```
<button type="submit">This is valid.</button>
<button type="submit" disabled>This is valid.</button>
<button type="submit" disabled="">This is valid.</button>
<button type="submit" disabled="disabled">This is valid.</button>
<button type="submit" disabled=true>This is valid. This will be disabled.</button>
<button type="submit" disabled='true'>This is valid. This will be disabled.</button>
<button type="submit" disabled="true">This is valid. This will be disabled.</button>
<button type="submit" disabled=false>This is valid. This will be disabled.</button>
<button type="submit" disabled="false">This is valid. This will be disabled.</button>
<button type="submit" disabled='false'>This is valid. This will be disabled.</button>
<button type="submit" disabled=hahah>This is valid. This will be disabled.</button>
<button type="submit" disabled='hahah'>This is valid. This will be disabled.</button>
<button type="submit" disabled="hahah">This is valid. This will be disabled.</button>
<input type="checkbox" checked disabled name="cheese">
<input type="checkbox" checked="checked" disabled="disabled" name="cheese">
<input type='checkbox' checked="" disabled="" name=cheese >
<div lang=""></div>

```
