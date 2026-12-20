## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,37] comment[37,79|41,76|37,41]<!-- text[79,84] comment[84,126|88,123|84,88]<!-- text[126,131] comment[131,173|135,170|131,135]<!-- text[173,178] comment[178,220|182,217|178,182]<!-- text[220,225] comment[225,267|229,264|225,229]<!-- text[267,271] close[271,278|273,277] text[278,279] close[279,286|281,285] text[286,288] doctype[288,303|298,302|-1,-1|-1,-1] text[303,304] comment[304,352|308,349|304,308]<!-- text[352,353] attr[359,363|365,370|364,365|370,371]" open[353,372|354,358] text[372,375] open[375,381|376,380] close[381,388|383,387] text[388,391] open[391,397|392,396] close[397,404|399,403] text[404,405] close[405,412|407,411] text[412,414] doctype[414,429|424,428|-1,-1|-1,-1] text[429,430] comment[430,483|434,480|430,434]<!-- text[483,484] attr[490,494|496,501|495,496|501,502]" open[484,503|485,489] text[503,506] open[506,512|507,511] close[512,519|514,518] text[519,522] open[522,528|523,527] close[528,535|530,534] text[535,536] close[536,543|538,542] text[543,545] doctype[545,560|555,559|-1,-1|-1,-1] text[560,561] comment[561,620|565,617|561,565]<!-- text[620,621] attr[627,631|633,638|632,633|638,639]" open[621,640|622,626] text[640,643] open[643,649|644,648] close[649,656|651,655] text[656,659] open[659,665|660,664] close[665,672|667,671] text[672,673] close[673,680|675,679] text[680,682] attr[688,693|695,699|694,695|699,700]" attr[701,706|708,714|707,708|714,715]" open[682,716|683,687] text[716,719] open[719,729|720,726] text[729,774] comment[774,897|778,894|774,778]<!-- text[897,902] open[902,907|903,906] text[907,909] close[909,915|911,914] text[915,920] comment[920,976|924,973|920,924]<!-- text[976,979] close[979,990|981,987] text[990,991] close[991,998|993,997] text[998,1000] doctype[1000,1015|1010,1014|-1,-1|-1,-1] text[1015,1016] comment[1016,1069|1020,1066|1016,1020]<!-- text[1069,1070] comment[1070,1093|1074,1090|1070,1074]<!-- open[1093,1099|1094,1098] comment[1099,1115|1103,1112|1099,1103]<!-- text[1115,1118] open[1118,1124|1119,1123] close[1124,1131|1126,1130] text[1131,1134] open[1134,1140|1135,1139] close[1140,1147|1142,1146] text[1147,1148] close[1148,1155|1150,1154] text[1155,1157] doctype[1157,1172|1167,1171|-1,-1|-1,-1] text[1172,1173] comment[1173,1226|1177,1223|1173,1177]<!-- text[1226,1227] comment[1227,1250|1231,1247|1227,1231]<!-- attr[1256,1261|-1,-1] open[1250,1262|1251,1255] comment[1262,1278|1266,1275|1262,1266]<!-- text[1278,1281] open[1281,1287|1282,1286] close[1287,1294|1289,1293] text[1294,1297] open[1297,1303|1298,1302] close[1303,1310|1305,1309] text[1310,1311] close[1311,1318|1313,1317] text[1318,1320] doctype[1320,1335|1330,1334|-1,-1|-1,-1] text[1335,1336] comment[1336,1395|1340,1392|1336,1340]<!-- text[1395,1396] comment[1396,1419|1400,1416|1396,1400]<!-- open[1419,1425|1420,1424] open[1425,1431|1426,1430] comment[1431,1447|1435,1444|1431,1435]<!-- text[1447,1450] close[1450,1457|1452,1456] text[1457,1460] open[1460,1466|1461,1465] close[1466,1473|1468,1472] text[1473,1474] close[1474,1481|1476,1480] text[1481,1483] doctype[1483,1498|1493,1497|-1,-1|-1,-1] text[1498,1499] comment[1499,1552|1503,1549|1499,1503]<!-- text[1552,1553] comment[1553,1577|1557,1574|1553,1557]<!-- open[1577,1583|1578,1582] comment[1583,1599|1587,1596|1583,1587]<!-- text[1599,1602] open[1602,1608|1603,1607] close[1608,1615|1610,1614] text[1615,1618] open[1618,1624|1619,1623] close[1624,1631|1626,1630] text[1631,1632] close[1632,1639|1634,1638] text[1639,1640] end=1640
```

## parses: tree

```
Document[0,1640]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1640] name="html" name[17,21] content[22,1640] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[25,1640] name="body" name[26,30] content[31,1640] startTag[25,31]
      childNodes[0]: Text[31,37] value="\n\n    "
      childNodes[1]: Comment[37,79] value="[if IE 5]>This is IE 5<br><![endif]"
      childNodes[2]: Text[79,84] value="\n    "
      childNodes[3]: Comment[84,126] value="[if IE 6]>This is IE 6<br><![endif]"
      childNodes[4]: Text[126,131] value="\n    "
      childNodes[5]: Comment[131,173] value="[if IE 7]>This is IE 7<br><![endif]"
      childNodes[6]: Text[173,178] value="\n    "
      childNodes[7]: Comment[178,220] value="[if IE 8]>This is IE 8<br><![endif]"
      childNodes[8]: Text[220,225] value="\n    "
      childNodes[9]: Comment[225,267] value="[if IE 9]>This is IE 9<br><![endif]"
      childNodes[10]: Text[267,719] value="\n\n  \n\n\n\n\n\n  \n  \n\n\n\n\n\n  \n  \n\n\n\n\n\n  \n  \n\n\n\n  "
      childNodes[11]: Element[719,990] name="center" name[720,726] content[729,979] startTag[719,729] endTag[979,990]
        childNodes[0]: Text[729,774] value="                                        \n    "
        childNodes[1]: Comment[774,897] value="[if (gte mso 9)|(IE)]><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" width=\"600\" align=\"center\"><tr><td><![endif]"
        childNodes[2]: Text[897,902] value="\n    "
        childNodes[3]: Element[902,915] name="div" name[903,906] content[907,909] startTag[902,907] endTag[909,915]
          childNodes: Text[907,909] value="  "
        childNodes[4]: Text[915,920] value="\n    "
        childNodes[5]: Comment[920,976] value="[if (gte mso 9)|(IE)]></td></tr></table><![endif]"
        childNodes[6]: Text[976,979] value="\n  "
      childNodes[12]: Text[990,1396] value="\n\n\n\n\n\n  \n  \n\n\n\n\n\n  \n  \n\n\n\n\n"
      childNodes[13]: Comment[1431,1447] value="<![endif]"
      childNodes[14]: Text[1447,1640] value="\n  \n  \n\n\n\n\n\n  \n  \n\n"
      attributes[0]: Attribute[688,700] name="width" value="100%" name[688,693] value[695,699]
      attributes[1]: Attribute[701,715] name="align" value="center" name[701,706] value[708,714]
    childNodes[2]: Comment[1016,1069] value="[if lt IE 9]><html class=\"legacy-ie\"><![endif]"
    childNodes[3]: Comment[1070,1093] value="[if gte IE 9]><!"
    childNodes[4]: Comment[1099,1115] value="<![endif]"
    attributes[0]: Attribute[359,371] name="lang" value="zh-CN" name[359,363] value[365,370]
    attributes[1]: Attribute[1256,1261] name="hello" name[1256,1261]
  childNodes[2]: Comment[304,352] value="[if lt IE 9]><html lang=\"zh-CN\"><![endif]"
  childNodes[3]: Comment[430,483] value="[if lt IE 9]><html lang=\"zh-CN\"><div><![endif]"
  childNodes[4]: Comment[561,620] value="[if lt IE 9]><html lang=\"zh-CN\"><div></div><![endif]"
  childNodes[5]: Comment[1173,1226] value="[if lt IE 9]><html class=\"legacy-ie\"><![endif]"
  childNodes[6]: Comment[1227,1250] value="[if gte IE 9]><!"
  childNodes[7]: Comment[1262,1278] value="<![endif]"
  childNodes[8]: Comment[1336,1395] value="[if lt IE 9]><html class=\"legacy-ie\"><head><![endif]"
  childNodes[9]: Comment[1396,1419] value="[if gte IE 9]><!"
  childNodes[10]: Comment[1499,1552] value="[if lt IE 9]><html class=\"legacy-ie\"><![endif]"
  childNodes[11]: Comment[1553,1577] value="[if gte IE 9\n]><!"
  childNodes[12]: Comment[1583,1599] value="<![endif]"
```

## parses: errors

```
warning[288,303]:unexpected-doctype warning[353,372]:non-html-root warning[375,381]:expected-eof-but-got-start-tag warning[375,381]:unexpected-start-tag-ignored warning[381,388]:unexpected-end-tag warning[391,397]:unexpected-start-tag warning[414,429]:unexpected-doctype warning[484,503]:non-html-root warning[506,512]:expected-eof-but-got-start-tag warning[506,512]:unexpected-start-tag-ignored warning[512,519]:unexpected-end-tag warning[522,528]:unexpected-start-tag warning[545,560]:unexpected-doctype warning[621,640]:non-html-root warning[643,649]:expected-eof-but-got-start-tag warning[643,649]:unexpected-start-tag-ignored warning[649,656]:unexpected-end-tag warning[659,665]:unexpected-start-tag warning[682,716]:expected-eof-but-got-start-tag warning[682,716]:unexpected-start-tag warning[1000,1015]:unexpected-doctype warning[1093,1099]:non-html-root warning[1118,1124]:unexpected-start-tag-after-body warning[1118,1124]:unexpected-start-tag-ignored warning[1124,1131]:unexpected-end-tag warning[1134,1140]:unexpected-start-tag warning[1157,1172]:unexpected-doctype warning[1250,1262]:non-html-root warning[1281,1287]:expected-eof-but-got-start-tag warning[1281,1287]:unexpected-start-tag-ignored warning[1287,1294]:unexpected-end-tag warning[1297,1303]:unexpected-start-tag warning[1320,1335]:unexpected-doctype warning[1419,1425]:non-html-root warning[1425,1431]:expected-eof-but-got-start-tag warning[1425,1431]:unexpected-start-tag-ignored warning[1450,1457]:unexpected-end-tag warning[1460,1466]:unexpected-start-tag warning[1483,1498]:unexpected-doctype warning[1577,1583]:non-html-root warning[1602,1608]:expected-eof-but-got-start-tag warning[1602,1608]:unexpected-start-tag-ignored warning[1608,1615]:unexpected-end-tag warning[1618,1624]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="zh-CN" hello><body width="100%" align="center">

    <!--[if IE 5]>This is IE 5<br /><![endif]-->
    <!--[if IE 6]>This is IE 6<br /><![endif]-->
    <!--[if IE 7]>This is IE 7<br /><![endif]-->
    <!--[if IE 8]>This is IE 8<br /><![endif]-->
    <!--[if IE 9]>This is IE 9<br /><![endif]-->

  





  
  





  
  





  
  



  <center>                                        
    <!--[if (gte mso 9)|(IE)]><table cellpadding="0" cellspacing="0" border="0" width="600" align="center"><tr><td><![endif]-->
    <div>  </div>
    <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
  </center>





  
  





  
  




<!--<![endif]-->
  
  





  
  

</body><!--[if lt IE 9]><html class="legacy-ie"><![endif]--><!--[if gte IE 9]><!--><!--<![endif]--></html><!--[if lt IE 9]><html lang="zh-CN"><![endif]--><!--[if lt IE 9]><html lang="zh-CN"><div><![endif]--><!--[if lt IE 9]><html lang="zh-CN"><div></div><![endif]--><!--[if lt IE 9]><html class="legacy-ie"><![endif]--><!--[if gte IE 9]><!--><!--<![endif]--><!--[if lt IE 9]><html class="legacy-ie"><head><![endif]--><!--[if gte IE 9]><!--><!--[if lt IE 9]><html class="legacy-ie"><![endif]--><!--[if gte IE 9
]><!--><!--<![endif]-->
```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=zh-CN hello><body width=100% align=center>

    <!--[if IE 5]>This is IE 5<br><![endif]-->
    <!--[if IE 6]>This is IE 6<br><![endif]-->
    <!--[if IE 7]>This is IE 7<br><![endif]-->
    <!--[if IE 8]>This is IE 8<br><![endif]-->
    <!--[if IE 9]>This is IE 9<br><![endif]-->

  





  
  





  
  





  
  



  <center>                                        
    <!--[if (gte mso 9)|(IE)]><table cellpadding="0" cellspacing="0" border="0" width="600" align="center"><tr><td><![endif]-->
    <div>  </div>
    <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
  </center>





  
  





  
  




<!--<![endif]-->
  
  





  
  

</body><!--[if lt IE 9]><html class="legacy-ie"><![endif]--><!--[if gte IE 9]><!--><!--<![endif]--></html><!--[if lt IE 9]><html lang="zh-CN"><![endif]--><!--[if lt IE 9]><html lang="zh-CN"><div><![endif]--><!--[if lt IE 9]><html lang="zh-CN"><div></div><![endif]--><!--[if lt IE 9]><html class="legacy-ie"><![endif]--><!--[if gte IE 9]><!--><!--<![endif]--><!--[if lt IE 9]><html class="legacy-ie"><head><![endif]--><!--[if gte IE 9]><!--><!--[if lt IE 9]><html class="legacy-ie"><![endif]--><!--[if gte IE 9
]><!--><!--<![endif]-->
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
  <body>

    <!--[if IE 5]>This is IE 5<br><![endif]-->
    <!--[if IE 6]>This is IE 6<br><![endif]-->
    <!--[if IE 7]>This is IE 7<br><![endif]-->
    <!--[if IE 8]>This is IE 8<br><![endif]-->
    <!--[if IE 9]>This is IE 9<br><![endif]-->

  </body>
</html>

<!DOCTYPE html>
<!--[if lt IE 9]><html lang="zh-CN"><![endif]-->
<html lang="zh-CN">
  <head></head>
  <body></body>
</html>

<!DOCTYPE html>
<!--[if lt IE 9]><html lang="zh-CN"><div><![endif]-->
<html lang="zh-CN">
  <head></head>
  <body></body>
</html>

<!DOCTYPE html>
<!--[if lt IE 9]><html lang="zh-CN"><div></div><![endif]-->
<html lang="zh-CN">
  <head></head>
  <body></body>
</html>

<body width="100%" align="center">
  <center  >                                        
    <!--[if (gte mso 9)|(IE)]><table cellpadding="0" cellspacing="0" border="0" width="600" align="center"><tr><td><![endif]-->
    <div>  </div>
    <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
  </center  >
</body>

<!DOCTYPE html>
<!--[if lt IE 9]><html class="legacy-ie"><![endif]-->
<!--[if gte IE 9]><!--><html><!--<![endif]-->
  <head></head>
  <body></body>
</html>

<!DOCTYPE html>
<!--[if lt IE 9]><html class="legacy-ie"><![endif]-->
<!--[if gte IE 9]><!--><html hello><!--<![endif]-->
  <head></head>
  <body></body>
</html>

<!DOCTYPE html>
<!--[if lt IE 9]><html class="legacy-ie"><head><![endif]-->
<!--[if gte IE 9]><!--><html><head><!--<![endif]-->
  </head>
  <body></body>
</html>

<!DOCTYPE html>
<!--[if lt IE 9]><html class="legacy-ie"><![endif]-->
<!--[if gte IE 9
]><!--><html><!--<![endif]-->
  <head></head>
  <body></body>
</html>

```
