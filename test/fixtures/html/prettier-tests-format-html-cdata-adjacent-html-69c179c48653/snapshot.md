## tokenizes: tokens

```
open[0,6|1,5] text[6,12] warning[12,21]:cdata-in-html-content comment[12,41|14,40|12,14]<! text[41,46] close[46,53|48,52] text[53,54] open[54,60|55,59] warning[60,69]:cdata-in-html-content comment[60,77|62,76|60,62]<! warning[77,86]:cdata-in-html-content comment[77,99|79,98|77,79]<! close[99,106|101,105] text[106,107] open[107,113|108,112] warning[113,122]:cdata-in-html-content comment[113,130|115,129|113,115]<! open[130,133|131,132] text[133,137] close[137,141|139,140] warning[141,150]:cdata-in-html-content comment[141,159|143,158|141,143]<! close[159,166|161,165] text[166,167] open[167,173|168,172] text[173,179] open[179,182|180,181] warning[182,191]:cdata-in-html-content comment[182,211|184,210|182,184]<! close[211,215|213,214] text[215,220] close[220,227|222,226] text[227,228] open[228,234|229,233] warning[234,243]:cdata-in-html-content comment[234,246|236,245|234,236]<! warning[246,255]:cdata-in-html-content comment[246,261|248,260|246,248]<! close[261,268|263,267] text[268,269] open[269,275|270,274] comment[275,290|279,287|275,279]<!-- warning[290,299]:cdata-in-html-content comment[290,319|292,318|290,292]<! comment[319,333|323,330|319,323]<!-- close[333,340|335,339] text[340,342] open[342,348|343,347] text[348,354] warning[354,363]:cdata-in-html-content comment[354,428|356,427|354,356]<! text[428,433] close[433,440|435,439] text[440,441] open[441,447|442,446] warning[447,456]:cdata-in-html-content comment[447,464|449,463|447,449]<! warning[464,473]:cdata-in-html-content comment[464,531|466,530|464,466]<! close[531,538|533,537] text[538,539] open[539,545|540,544] warning[545,554]:cdata-in-html-content comment[545,562|547,561|545,547]<! open[562,565|563,564] text[565,609] close[609,613|611,612] warning[613,622]:cdata-in-html-content comment[613,631|615,630|613,615]<! close[631,638|633,637] text[638,639] open[639,645|640,644] text[645,651] open[651,654|652,653] warning[654,663]:cdata-in-html-content comment[654,728|656,727|654,656]<! close[728,732|730,731] text[732,737] close[737,744|739,743] text[744,745] open[745,751|746,750] warning[751,760]:cdata-in-html-content comment[751,763|753,762|751,753]<! warning[763,772]:cdata-in-html-content comment[763,832|765,831|763,765]<! close[832,839|834,838] text[839,840] open[840,846|841,845] comment[846,861|850,858|846,850]<!-- warning[861,870]:cdata-in-html-content comment[861,926|863,925|861,863]<! comment[926,940|930,937|926,930]<!-- close[940,947|942,946] text[947,949] open[949,954|950,953] text[954,960] warning[960,969]:cdata-in-html-content comment[960,1034|962,1033|960,962]<! text[1034,1039] close[1039,1045|1041,1044] text[1045,1046] open[1046,1051|1047,1050] warning[1051,1060]:cdata-in-html-content comment[1051,1068|1053,1067|1051,1053]<! warning[1068,1077]:cdata-in-html-content comment[1068,1135|1070,1134|1068,1070]<! close[1135,1141|1137,1140] text[1141,1142] open[1142,1147|1143,1146] warning[1147,1156]:cdata-in-html-content comment[1147,1164|1149,1163|1147,1149]<! open[1164,1167|1165,1166] text[1167,1211] close[1211,1215|1213,1214] warning[1215,1224]:cdata-in-html-content comment[1215,1233|1217,1232|1215,1217]<! close[1233,1239|1235,1238] text[1239,1240] open[1240,1245|1241,1244] text[1245,1251] open[1251,1254|1252,1253] warning[1254,1263]:cdata-in-html-content comment[1254,1328|1256,1327|1254,1256]<! close[1328,1332|1330,1331] text[1332,1337] close[1337,1343|1339,1342] text[1343,1344] open[1344,1349|1345,1348] warning[1349,1358]:cdata-in-html-content comment[1349,1361|1351,1360|1349,1351]<! warning[1361,1370]:cdata-in-html-content comment[1361,1430|1363,1429|1361,1363]<! close[1430,1436|1432,1435] text[1436,1437] open[1437,1442|1438,1441] comment[1442,1457|1446,1454|1442,1446]<!-- warning[1457,1466]:cdata-in-html-content comment[1457,1522|1459,1521|1457,1459]<! comment[1522,1536|1526,1533|1522,1526]<!-- close[1536,1542|1538,1541] text[1542,1543] end=1543
```

## parses: tree

```
Document[0,1543]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,53] name="span" name[1,5] content[6,46] startTag[0,6] endTag[46,53]
        childNodes[0]: Text[6,12] value="before"
        childNodes[1]: Comment[12,41] value="[CDATA[  keep   spaces  ]]"
        childNodes[2]: Text[41,46] value="after"
      childNodes[1]: Text[53,54] value="\n"
      childNodes[2]: Element[54,106] name="span" name[55,59] content[60,99] startTag[54,60] endTag[99,106]
        childNodes[0]: Comment[60,77] value="[CDATA[first]]"
        childNodes[1]: Comment[77,99] value="[CDATA[  second  ]]"
      childNodes[3]: Text[106,107] value="\n"
      childNodes[4]: Element[107,166] name="span" name[108,112] content[113,159] startTag[107,113] endTag[159,166]
        childNodes[0]: Comment[113,130] value="[CDATA[first]]"
        childNodes[1]: Element[130,141] name="b" name[131,132] content[133,137] startTag[130,133] endTag[137,141]
          childNodes: Text[133,137] value="bold"
        childNodes[2]: Comment[141,159] value="[CDATA[second]]"
      childNodes[5]: Text[166,167] value="\n"
      childNodes[6]: Element[167,227] name="span" name[168,172] content[173,220] startTag[167,173] endTag[220,227]
        childNodes[0]: Text[173,179] value="before"
        childNodes[1]: Element[179,215] name="b" name[180,181] content[182,211] startTag[179,182] endTag[211,215]
          childNodes: Comment[182,211] value="[CDATA[  keep   spaces  ]]"
        childNodes[2]: Text[215,220] value="after"
      childNodes[7]: Text[227,228] value="\n"
      childNodes[8]: Element[228,268] name="span" name[229,233] content[234,261] startTag[228,234] endTag[261,268]
        childNodes[0]: Comment[234,246] value="[CDATA[]]"
        childNodes[1]: Comment[246,261] value="[CDATA[   ]]"
      childNodes[9]: Text[268,269] value="\n"
      childNodes[10]: Element[269,340] name="span" name[270,274] content[275,333] startTag[269,275] endTag[333,340]
        childNodes[0]: Comment[275,290] value=" before "
        childNodes[1]: Comment[290,319] value="[CDATA[  keep   spaces  ]]"
        childNodes[2]: Comment[319,333] value=" after "
      childNodes[11]: Text[340,342] value="\n\n"
      childNodes[12]: Element[342,440] name="span" name[343,347] content[348,433] startTag[342,348] endTag[433,440]
        childNodes[0]: Text[348,354] value="before"
        childNodes[1]: Comment[354,428] value="[CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]"
        childNodes[2]: Text[428,433] value="after"
      childNodes[13]: Text[440,441] value="\n"
      childNodes[14]: Element[441,538] name="span" name[442,446] content[447,531] startTag[441,447] endTag[531,538]
        childNodes[0]: Comment[447,464] value="[CDATA[first]]"
        childNodes[1]: Comment[464,531] value="[CDATA[  second   second   second   second   second   second  ]]"
      childNodes[15]: Text[538,539] value="\n"
      childNodes[16]: Element[539,638] name="span" name[540,544] content[545,631] startTag[539,545] endTag[631,638]
        childNodes[0]: Comment[545,562] value="[CDATA[first]]"
        childNodes[1]: Element[562,613] name="b" name[563,564] content[565,609] startTag[562,565] endTag[609,613]
          childNodes: Text[565,609] value="bold bold bold bold bold bold bold bold bold"
        childNodes[2]: Comment[613,631] value="[CDATA[second]]"
      childNodes[17]: Text[638,639] value="\n"
      childNodes[18]: Element[639,744] name="span" name[640,644] content[645,737] startTag[639,645] endTag[737,744]
        childNodes[0]: Text[645,651] value="before"
        childNodes[1]: Element[651,732] name="b" name[652,653] content[654,728] startTag[651,654] endTag[728,732]
          childNodes: Comment[654,728] value="[CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]"
        childNodes[2]: Text[732,737] value="after"
      childNodes[19]: Text[744,745] value="\n"
      childNodes[20]: Element[745,839] name="span" name[746,750] content[751,832] startTag[745,751] endTag[832,839]
        childNodes[0]: Comment[751,763] value="[CDATA[]]"
        childNodes[1]: Comment[763,832] value="[CDATA[                                                         ]]"
      childNodes[21]: Text[839,840] value="\n"
      childNodes[22]: Element[840,947] name="span" name[841,845] content[846,940] startTag[840,846] endTag[940,947]
        childNodes[0]: Comment[846,861] value=" before "
        childNodes[1]: Comment[861,926] value="[CDATA[  keep   spaces   spaces   spaces   spaces   spaces  ]]"
        childNodes[2]: Comment[926,940] value=" after "
      childNodes[23]: Text[947,949] value="\n\n"
      childNodes[24]: Element[949,1045] name="div" name[950,953] content[954,1039] startTag[949,954] endTag[1039,1045]
        childNodes[0]: Text[954,960] value="before"
        childNodes[1]: Comment[960,1034] value="[CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]"
        childNodes[2]: Text[1034,1039] value="after"
      childNodes[25]: Text[1045,1046] value="\n"
      childNodes[26]: Element[1046,1141] name="div" name[1047,1050] content[1051,1135] startTag[1046,1051] endTag[1135,1141]
        childNodes[0]: Comment[1051,1068] value="[CDATA[first]]"
        childNodes[1]: Comment[1068,1135] value="[CDATA[  second   second   second   second   second   second  ]]"
      childNodes[27]: Text[1141,1142] value="\n"
      childNodes[28]: Element[1142,1239] name="div" name[1143,1146] content[1147,1233] startTag[1142,1147] endTag[1233,1239]
        childNodes[0]: Comment[1147,1164] value="[CDATA[first]]"
        childNodes[1]: Element[1164,1215] name="b" name[1165,1166] content[1167,1211] startTag[1164,1167] endTag[1211,1215]
          childNodes: Text[1167,1211] value="bold bold bold bold bold bold bold bold bold"
        childNodes[2]: Comment[1215,1233] value="[CDATA[second]]"
      childNodes[29]: Text[1239,1240] value="\n"
      childNodes[30]: Element[1240,1343] name="div" name[1241,1244] content[1245,1337] startTag[1240,1245] endTag[1337,1343]
        childNodes[0]: Text[1245,1251] value="before"
        childNodes[1]: Element[1251,1332] name="b" name[1252,1253] content[1254,1328] startTag[1251,1254] endTag[1328,1332]
          childNodes: Comment[1254,1328] value="[CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]"
        childNodes[2]: Text[1332,1337] value="after"
      childNodes[31]: Text[1343,1344] value="\n"
      childNodes[32]: Element[1344,1436] name="div" name[1345,1348] content[1349,1430] startTag[1344,1349] endTag[1430,1436]
        childNodes[0]: Comment[1349,1361] value="[CDATA[]]"
        childNodes[1]: Comment[1361,1430] value="[CDATA[                                                         ]]"
      childNodes[33]: Text[1436,1437] value="\n"
      childNodes[34]: Element[1437,1542] name="div" name[1438,1441] content[1442,1536] startTag[1437,1442] endTag[1536,1542]
        childNodes[0]: Comment[1442,1457] value=" before "
        childNodes[1]: Comment[1457,1522] value="[CDATA[  keep   spaces   spaces   spaces   spaces   spaces  ]]"
        childNodes[2]: Comment[1522,1536] value=" after "
      childNodes[35]: Text[1542,1543] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[12,21]:cdata-in-html-content warning[60,69]:cdata-in-html-content warning[77,86]:cdata-in-html-content warning[113,122]:cdata-in-html-content warning[141,150]:cdata-in-html-content warning[182,191]:cdata-in-html-content warning[234,243]:cdata-in-html-content warning[246,255]:cdata-in-html-content warning[290,299]:cdata-in-html-content warning[354,363]:cdata-in-html-content warning[447,456]:cdata-in-html-content warning[464,473]:cdata-in-html-content warning[545,554]:cdata-in-html-content warning[613,622]:cdata-in-html-content warning[654,663]:cdata-in-html-content warning[751,760]:cdata-in-html-content warning[763,772]:cdata-in-html-content warning[861,870]:cdata-in-html-content warning[960,969]:cdata-in-html-content warning[1051,1060]:cdata-in-html-content warning[1068,1077]:cdata-in-html-content warning[1147,1156]:cdata-in-html-content warning[1215,1224]:cdata-in-html-content warning[1254,1263]:cdata-in-html-content warning[1349,1358]:cdata-in-html-content warning[1361,1370]:cdata-in-html-content warning[1457,1466]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<span>before<![CDATA[  keep   spaces  ]]>after</span>
<span><![CDATA[first]]><![CDATA[  second  ]]></span>
<span><![CDATA[first]]><b>bold</b><![CDATA[second]]></span>
<span>before<b><![CDATA[  keep   spaces  ]]></b>after</span>
<span><![CDATA[]]><![CDATA[   ]]></span>
<span><!-- before --><![CDATA[  keep   spaces  ]]><!-- after --></span>

<span
  >before<![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]>after</span
>
<span
  ><![CDATA[first]]><![CDATA[  second   second   second   second   second   second  ]]></span
>
<span
  ><![CDATA[first]]><b>bold bold bold bold bold bold bold bold bold</b
  ><![CDATA[second]]></span
>
<span
  >before<b
    ><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]></b
  >after</span
>
<span
  ><![CDATA[]]><![CDATA[                                                         ]]></span
>
<span
  ><!-- before --><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces  ]]><!-- after --></span
>

<div
  >before<![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]>after</div
>
<div
  ><![CDATA[first]]><![CDATA[  second   second   second   second   second   second  ]]></div
>
<div
  ><![CDATA[first]]><b>bold bold bold bold bold bold bold bold bold</b
  ><![CDATA[second]]></div
>
<div
  >before<b
    ><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]></b
  >after</div
>
<div
  ><![CDATA[]]><![CDATA[                                                         ]]></div
>
<div
  ><!-- before --><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces  ]]><!-- after --></div
>

```

## prints {"mode":"minify"}: code

```
<span>beforeafter</span>
<span></span>
<span><b>bold</b></span>
<span>before<b></b>after</span>
<span></span>
<span></span>

<span>beforeafter</span>
<span></span>
<span><b>bold bold bold bold bold bold bold bold bold</b></span>
<span>before<b></b>after</span>
<span></span>
<span></span>

<div>beforeafter</div>
<div></div>
<div><b>bold bold bold bold bold bold bold bold bold</b></div>
<div>before<b></b>after</div>
<div></div>
<div></div>

```

## prints {"mode":"copy"}: code

```
<span>before<![CDATA[  keep   spaces  ]]>after</span>
<span><![CDATA[first]]><![CDATA[  second  ]]></span>
<span><![CDATA[first]]><b>bold</b><![CDATA[second]]></span>
<span>before<b><![CDATA[  keep   spaces  ]]></b>after</span>
<span><![CDATA[]]><![CDATA[   ]]></span>
<span><!-- before --><![CDATA[  keep   spaces  ]]><!-- after --></span>

<span>before<![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]>after</span>
<span><![CDATA[first]]><![CDATA[  second   second   second   second   second   second  ]]></span>
<span><![CDATA[first]]><b>bold bold bold bold bold bold bold bold bold</b><![CDATA[second]]></span>
<span>before<b><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]></b>after</span>
<span><![CDATA[]]><![CDATA[                                                         ]]></span>
<span><!-- before --><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces  ]]><!-- after --></span>

<div>before<![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]>after</div>
<div><![CDATA[first]]><![CDATA[  second   second   second   second   second   second  ]]></div>
<div><![CDATA[first]]><b>bold bold bold bold bold bold bold bold bold</b><![CDATA[second]]></div>
<div>before<b><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces   spaces  ]]></b>after</div>
<div><![CDATA[]]><![CDATA[                                                         ]]></div>
<div><!-- before --><![CDATA[  keep   spaces   spaces   spaces   spaces   spaces  ]]><!-- after --></div>

```
