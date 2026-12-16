## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,46] close[46,54|48,53] text[54,55] attr[62,66|68,76|67,68|76,77]" open[55,78|56,61] text[78,90] close[90,98|92,97] text[98,99] attr[106,110|112,125|111,112|125,126]" open[99,127|100,105] text[127,139] close[139,147|141,146] text[147,148] attr[154,157|159,169|158,159|169,170]" attr[171,175|177,185|176,177|185,186]" attr[187,192|194,197|193,194|197,198]" attr[199,203|205,210|204,205|210,211]" open[148,212|149,153] text[212,213] attr[219,222|224,234|223,224|234,235]" attr[236,241|243,249|242,243|249,250]" attr[251,255|257,262|256,257|262,263]" open[213,264|214,218] text[264,265] attr[271,274|276,283|275,276|283,284]" attr[285,287|289,293|288,289|293,294]" attr[295,299|301,311|300,301|311,312]" attr[313,317|319,326|318,319|326,327]" open[265,328|266,270] text[328,329] attr[336,341|343,346|342,343|346,347]" open[329,348|330,335] text[348,361] close[361,369|363,368] text[369,370] attr[378,382|384,399|383,384|399,400]" attr[401,404|406,410|405,406|410,411]" open[370,412|371,377] close[412,421|414,420] text[421,422] attr[430,434|436,451|435,436|451,452]" attr[453,456|458,462|457,458|462,463]" open[422,464|423,429] close[464,473|466,472] text[473,474] attr[482,490|492,502|491,492|502,503]" attr[504,507|509,513|508,509|513,514]" open[474,515|475,481] close[515,524|517,523] text[524,525] attr[533,540|542,547|541,542|547,548]" attr[549,552|554,558|553,554|558,559]" open[525,560|526,532] close[560,569|562,568] text[569,570] attr[578,585|587,597|586,587|597,598]" attr[599,602|604,608|603,604|608,609]" open[570,610|571,577] close[610,619|612,618] text[619,620] attr[628,632|634,640|633,634|640,641]" attr[642,645|647,651|646,647|651,652]" open[620,653|621,627] close[653,662|655,661] text[662,663] attr[671,675|677,677|676,677|677,678]" attr[679,682|684,688|683,684|688,689]" open[663,690|664,670] close[690,699|692,698] text[699,700] attr[708,712|714,733|713,714|733,734]" open[700,735|701,707] text[735,742] close[742,751|744,750] text[751,752] attr[759,763|764,772] open[752,773|753,758] text[773,785] close[785,793|787,792] text[793,794] attr[800,803|804,814] attr[815,819|820,828] attr[829,834|835,838] attr[839,843|844,849] open[794,850|795,799] text[850,851] attr[859,866|867,872] attr[873,876|877,881] open[851,882|852,858] close[882,891|884,890] text[891,892] close[892,899|894,898] text[899,900] open[900,906|901,905] text[906,907] attr[914,918|920,924|919,920|924,925]" attr[926,930|932,933|931,932|933,934]" open[907,935|908,913] text[935,936] attr[943,947|949,957|948,949|957,958]" attr[959,963|965,966|964,965|966,967]" open[936,968|937,942] text[968,969] attr[975,981|983,986|982,983|986,987]" attr[988,995|997,1030|996,997|1030,1031]" open[969,1032|970,974] attr[1040,1044|1046,1052|1045,1046|1052,1053]" open[1032,1054|1033,1039] text[1054,1055] close[1055,1064|1057,1063] close[1064,1071|1066,1070] text[1071,1072] open[1072,1079|1073,1078] open[1079,1083|1080,1082] attr[1087,1094|1096,1097|1095,1096|1097,1098]" open[1083,1099|1084,1086] text[1099,1100] close[1100,1105|1102,1104] attr[1109,1116|1118,1119|1117,1118|1119,1120]" open[1105,1121|1106,1108] text[1121,1122] close[1122,1127|1124,1126] close[1127,1132|1129,1131] close[1132,1140|1134,1139] text[1140,1141] attr[1151,1155|1157,1161|1156,1157|1161,1162]" open[1141,1163|1142,1150] close[1163,1174|1165,1173] text[1174,1175] close[1175,1182|1177,1181] text[1182,1183] close[1183,1190|1185,1189] text[1190,1191] end=1191
```

## parses: tree

```
Document[0,1191]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1191] name="html" name[17,21] content[22,1191] startTag[16,22]
    childNodes[0]: Element[23,892] name="head" name[24,28] content[29,892] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,54] name="title" name[31,36] content[37,46] startTag[30,37] endTag[46,54]
        childNodes: Text[37,46] value="Redundant"
      childNodes[2]: Text[54,55] value="\n"
      childNodes[3]: Element[55,98] name="style" name[56,61] content[78,90] startTag[55,78] endTag[90,98]
        attributes: Attribute[62,77] name="type" value="text/css" name[62,66] value[68,76]
        childNodes: Text[78,90] value="a{color:red}"
      childNodes[4]: Text[98,99] value="\n"
      childNodes[5]: Element[99,147] name="style" name[100,105] content[127,139] startTag[99,127] endTag[139,147]
        attributes: Attribute[106,126] name="type" value="text/template" name[106,110] value[112,125]
        childNodes: Text[127,139] value="a { not css "
      childNodes[6]: Text[147,148] value="\n"
      childNodes[7]: Element[148,212] name="link" selfClosing name[149,153] content[212,212] startTag[148,212]
        attributes[0]: Attribute[154,170] name="rel" value="stylesheet" name[154,157] value[159,169]
        attributes[1]: Attribute[171,186] name="type" value="text/css" name[171,175] value[177,185]
        attributes[2]: Attribute[187,198] name="media" value="all" name[187,192] value[194,197]
        attributes[3]: Attribute[199,211] name="href" value="x.css" name[199,203] value[205,210]
      childNodes[8]: Text[212,213] value="\n"
      childNodes[9]: Element[213,264] name="link" selfClosing name[214,218] content[264,264] startTag[213,264]
        attributes[0]: Attribute[219,235] name="rel" value="stylesheet" name[219,222] value[224,234]
        attributes[1]: Attribute[236,250] name="media" value="screen" name[236,241] value[243,249]
        attributes[2]: Attribute[251,263] name="href" value="y.css" name[251,255] value[257,262]
      childNodes[10]: Text[264,265] value="\n"
      childNodes[11]: Element[265,328] name="link" selfClosing name[266,270] content[328,328] startTag[265,328]
        attributes[0]: Attribute[271,284] name="rel" value="preload" name[271,274] value[276,283]
        attributes[1]: Attribute[285,294] name="as" value="font" name[285,287] value[289,293]
        attributes[2]: Attribute[295,312] name="type" value="font/woff2" name[295,299] value[301,311]
        attributes[3]: Attribute[313,327] name="href" value="f.woff2" name[313,317] value[319,326]
      childNodes[12]: Text[328,329] value="\n"
      childNodes[13]: Element[329,369] name="style" name[330,335] content[348,361] startTag[329,348] endTag[361,369]
        attributes: Attribute[336,347] name="media" value="all" name[336,341] value[343,346]
        childNodes: Text[348,361] value="b{color:blue}"
      childNodes[14]: Text[369,370] value="\n"
      childNodes[15]: Element[370,421] name="script" name[371,377] content[412,412] startTag[370,412] endTag[412,421]
        attributes[0]: Attribute[378,400] name="type" value="text/javascript" name[378,382] value[384,399]
        attributes[1]: Attribute[401,411] name="src" value="a.js" name[401,404] value[406,410]
      childNodes[16]: Text[421,422] value="\n"
      childNodes[17]: Element[422,473] name="script" name[423,429] content[464,464] startTag[422,464] endTag[464,473]
        attributes[0]: Attribute[430,452] name="type" value="TEXT/JavaScript" name[430,434] value[436,451]
        attributes[1]: Attribute[453,463] name="src" value="b.js" name[453,456] value[458,462]
      childNodes[18]: Text[473,474] value="\n"
      childNodes[19]: Element[474,524] name="script" name[475,481] content[515,515] startTag[474,515] endTag[515,524]
        attributes[0]: Attribute[482,503] name="language" value="javascript" name[482,490] value[492,502]
        attributes[1]: Attribute[504,514] name="src" value="c.js" name[504,507] value[509,513]
      childNodes[20]: Text[524,525] value="\n"
      childNodes[21]: Element[525,569] name="script" name[526,532] content[560,560] startTag[525,560] endTag[560,569]
        attributes[0]: Attribute[533,548] name="charset" value="utf-8" name[533,540] value[542,547]
        attributes[1]: Attribute[549,559] name="src" value="z.js" name[549,552] value[554,558]
      childNodes[22]: Text[569,570] value="\n"
      childNodes[23]: Element[570,619] name="script" name[571,577] content[610,610] startTag[570,610] endTag[610,619]
        attributes[0]: Attribute[578,598] name="charset" value="iso-8859-1" name[578,585] value[587,597]
        attributes[1]: Attribute[599,609] name="src" value="w.js" name[599,602] value[604,608]
      childNodes[24]: Text[619,620] value="\n"
      childNodes[25]: Element[620,662] name="script" name[621,627] content[653,653] startTag[620,653] endTag[653,662]
        attributes[0]: Attribute[628,641] name="type" value="module" name[628,632] value[634,640]
        attributes[1]: Attribute[642,652] name="src" value="m.js" name[642,645] value[647,651]
      childNodes[26]: Text[662,663] value="\n"
      childNodes[27]: Element[663,699] name="script" name[664,670] content[690,690] startTag[663,690] endTag[690,699]
        attributes[0]: Attribute[671,678] name="type" name[671,675] value[677,677]
        attributes[1]: Attribute[679,689] name="src" value="e.js" name[679,682] value[684,688]
      childNodes[28]: Text[699,700] value="\n"
      childNodes[29]: Element[700,751] name="script" name[701,707] content[735,742] startTag[700,735] endTag[742,751]
        attributes: Attribute[708,734] name="type" value="application/ld+json" name[708,712] value[714,733]
        childNodes: Text[735,742] value="{\"a\":1}"
      childNodes[30]: Text[751,752] value="\n"
      childNodes[31]: Element[752,793] name="style" name[753,758] content[773,785] startTag[752,773] endTag[785,793]
        attributes: Attribute[759,772] name="type" value="text/css" name[759,763] value[764,772]
        childNodes: Text[773,785] value="c{color:red}"
      childNodes[32]: Text[793,794] value="\n"
      childNodes[33]: Element[794,850] name="link" selfClosing name[795,799] content[850,850] startTag[794,850]
        attributes[0]: Attribute[800,814] name="rel" value="stylesheet" name[800,803] value[804,814]
        attributes[1]: Attribute[815,828] name="type" value="text/css" name[815,819] value[820,828]
        attributes[2]: Attribute[829,838] name="media" value="all" name[829,834] value[835,838]
        attributes[3]: Attribute[839,849] name="href" value="u.css" name[839,843] value[844,849]
      childNodes[34]: Text[850,851] value="\n"
      childNodes[35]: Element[851,891] name="script" name[852,858] content[882,882] startTag[851,882] endTag[882,891]
        attributes[0]: Attribute[859,872] name="charset" value="utf-8" name[859,866] value[867,872]
        attributes[1]: Attribute[873,881] name="src" value="u.js" name[873,876] value[877,881]
      childNodes[36]: Text[891,892] value="\n"
    childNodes[1]: Text[899,900] value="\n"
    childNodes[2]: Element[900,1191] name="body" name[901,905] content[906,1191] startTag[900,906]
      childNodes[0]: Text[906,907] value="\n"
      childNodes[1]: Element[907,935] name="input" selfClosing name[908,913] content[935,935] startTag[907,935]
        attributes[0]: Attribute[914,925] name="type" value="text" name[914,918] value[920,924]
        attributes[1]: Attribute[926,934] name="name" value="a" name[926,930] value[932,933]
      childNodes[2]: Text[935,936] value="\n"
      childNodes[3]: Element[936,968] name="input" selfClosing name[937,942] content[968,968] startTag[936,968]
        attributes[0]: Attribute[943,958] name="type" value="checkbox" name[943,947] value[949,957]
        attributes[1]: Attribute[959,967] name="name" value="b" name[959,963] value[965,966]
      childNodes[4]: Text[968,969] value="\n"
      childNodes[5]: Element[969,1032] name="form" name[970,974] content[1032,1032] startTag[969,1032]
        attributes[0]: Attribute[975,987] name="method" value="get" name[975,981] value[983,986]
        attributes[1]: Attribute[988,1031] name="enctype" value="application/x-www-form-urlencoded" name[988,995] value[997,1030]
        childNodes: Element[1032,1064] name="button" name[1033,1039] content[1054,1055] startTag[1032,1054] endTag[1055,1064]
          attributes: Attribute[1040,1053] name="type" value="submit" name[1040,1044] value[1046,1052]
          childNodes: Text[1054,1055] value="b"
      childNodes[6]: Text[1071,1072] value="\n"
      childNodes[7]: Element[1072,1140] name="table" name[1073,1078] content[1079,1132] startTag[1072,1079] endTag[1132,1140]
        childNodes: Element[1079,1132] name="tbody" name[1080,1082] content[1083,1132]
          childNodes: Element[1079,1127] name="tr" name[1080,1082] content[1083,1127] startTag[1079,1083]
            childNodes[0]: Element[1083,1105] name="td" name[1084,1086] content[1099,1100] startTag[1083,1099] endTag[1100,1105]
              attributes: Attribute[1087,1098] name="colspan" value="1" name[1087,1094] value[1096,1097]
              childNodes: Text[1099,1100] value="c"
            childNodes[1]: Element[1105,1127] name="td" name[1106,1108] content[1121,1122] startTag[1105,1121] endTag[1122,1127]
              attributes: Attribute[1109,1120] name="colspan" value="2" name[1109,1116] value[1118,1119]
              childNodes: Text[1121,1122] value="d"
      childNodes[8]: Text[1140,1141] value="\n"
      childNodes[9]: Element[1141,1174] name="textarea" name[1142,1150] content[1163,1163] startTag[1141,1163] endTag[1163,1174]
        attributes: Attribute[1151,1162] name="wrap" value="soft" name[1151,1155] value[1157,1161]
      childNodes[10]: Text[1174,1191] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head>
<title>Redundant</title>
<style type="text/css">a{color:red}</style>
<style type="text/template">a { not css </style>
<link rel="stylesheet" type="text/css" media="all" href="x.css" />
<link rel="stylesheet" media="screen" href="y.css" />
<link rel="preload" as="font" type="font/woff2" href="f.woff2" />
<style media="all">b{color:blue}</style>
<script type="text/javascript" src="a.js"></script>
<script type="TEXT/JavaScript" src="b.js"></script>
<script language="javascript" src="c.js"></script>
<script charset="utf-8" src="z.js"></script>
<script charset="iso-8859-1" src="w.js"></script>
<script type="module" src="m.js"></script>
<script type="" src="e.js"></script>
<script type="application/ld+json">{"a":1}</script>
<style type="text/css">c{color:red}</style>
<link rel="stylesheet" type="text/css" media="all" href="u.css" />
<script charset="utf-8" src="u.js"></script>
</head>
<body>
<input type="text" name="a" />
<input type="checkbox" name="b" />
<form method="get" enctype="application/x-www-form-urlencoded"
      ><button type="submit">b</button></form
    >
<table><tr><td colspan="1">c</td><td colspan="2">d</td></tr></table>
<textarea wrap="soft"></textarea>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Redundant</title><style type=text/css>a{color:red}</style><style type=text/template>a { not css </style><link rel=stylesheet type=text/css media=all href=x.css><link rel=stylesheet media=screen href=y.css><link rel=preload as=font type=font/woff2 href=f.woff2><style media=all>b{color:blue}</style><script type=text/javascript src=a.js></script><script type=TEXT/JavaScript src=b.js></script><script language=javascript src=c.js></script><script charset=utf-8 src=z.js></script><script charset=iso-8859-1 src=w.js></script><script type=module src=m.js></script><script type src=e.js></script><script type=application/ld+json>{"a":1}</script><style type=text/css>c{color:red}</style><link rel=stylesheet type=text/css media=all href=u.css><script charset=utf-8 src=u.js></script></head><body>
<input type=text name=a>
<input type=checkbox name=b>
<form method=get enctype=application/x-www-form-urlencoded><button type=submit>b</button></form>
<table><tr><td colspan=1>c<td colspan=2>d</table>
<textarea wrap=soft></textarea>


</body></html>
```

## prints {"mode":"minify","removeRedundantAttributes":true}: code

```
<!doctype html><head><title>Redundant</title><style>a{color:red}</style><style type=text/template>a { not css </style><link rel=stylesheet href=x.css><link rel=stylesheet media=screen href=y.css><link rel=preload as=font type=font/woff2 href=f.woff2><style media=all>b{color:blue}</style><script src=a.js></script><script src=b.js></script><script src=c.js></script><script charset=utf-8 src=z.js></script><script charset=iso-8859-1 src=w.js></script><script type=module src=m.js></script><script type src=e.js></script><script type=application/ld+json>{"a":1}</script><style>c{color:red}</style><link rel=stylesheet href=u.css><script charset=utf-8 src=u.js></script></head><body>
<input type=text name=a>
<input type=checkbox name=b>
<form method=get enctype=application/x-www-form-urlencoded><button type=submit>b</button></form>
<table><tr><td colspan=1>c<td colspan=2>d</table>
<textarea wrap=soft></textarea>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>Redundant</title>
<style type="text/css">a{color:red}</style>
<style type="text/template">a { not css </style>
<link rel="stylesheet" type="text/css" media="all" href="x.css">
<link rel="stylesheet" media="screen" href="y.css">
<link rel="preload" as="font" type="font/woff2" href="f.woff2">
<style media="all">b{color:blue}</style>
<script type="text/javascript" src="a.js"></script>
<script type="TEXT/JavaScript" src="b.js"></script>
<script language="javascript" src="c.js"></script>
<script charset="utf-8" src="z.js"></script>
<script charset="iso-8859-1" src="w.js"></script>
<script type="module" src="m.js"></script>
<script type="" src="e.js"></script>
<script type="application/ld+json">{"a":1}</script>
<style type=text/css>c{color:red}</style>
<link rel=stylesheet type=text/css media=all href=u.css>
<script charset=utf-8 src=u.js></script>
</head>
<body>
<input type="text" name="a">
<input type="checkbox" name="b">
<form method="get" enctype="application/x-www-form-urlencoded"><button type="submit">b</button></form>
<table><tr><td colspan="1">c</td><td colspan="2">d</td></tr></table>
<textarea wrap="soft"></textarea>
</body>
</html>

```
