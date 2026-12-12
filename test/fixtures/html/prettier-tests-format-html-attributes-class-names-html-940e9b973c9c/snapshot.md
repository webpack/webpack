## tokenizes: tokens

```
attr[5,10|12,42|11,12|42,43]" open[0,44|1,4] text[44,46] attr[51,56|58,60|57,58|60,61]" open[46,62|47,50] text[62,63] attr[68,73|-1,-1] open[63,74|64,67] text[74,76] attr[81,86|88,493|87,88|493,494]" open[76,495|77,80] text[495,497] attr[502,507|509,525|508,509|525,526]" open[497,527|498,501] text[527,528] attr[533,538|540,564|539,540|564,565]" open[528,566|529,532] text[566,568] comment[568,584|572,581|568,572]<!-- text[584,585] comment[585,673|589,670|585,589]<!-- text[673,674] attr[679,684|686,726|685,686|726,727]" open[674,728|675,678] text[728,730] comment[730,757|734,754|730,734]<!-- text[757,758] attr[763,765|767,781|766,767|781,782]" attr[783,788|790,985|789,790|985,986]" open[758,987|759,762] text[987,988] attr[993,998|1000,1082|999,1000|1082,1083]" open[988,1085|989,992] attr[1089,1094|1096,1121|1095,1096|1121,1122]" open[1085,1123|1086,1088] attr[1126,1128|1130,1141|1129,1130|1141,1142]" attr[1143,1147|1149,1171|1148,1149|1171,1172]" attr[1173,1178|1180,1191|1179,1180|1191,1192]" attr[1193,1201|1203,1236|1202,1203|1236,1237]" open[1123,1238|1124,1125] text[1238,1239] attr[1244,1249|1251,1301|1250,1251|1301,1302]" attr[1303,1306|1308,1383|1307,1308|1383,1384]" attr[1385,1391|1393,1397|1392,1393|1397,1398]" attr[1399,1404|1406,1411|1405,1406|1411,1412]" attr[1413,1416|1418,1423|1417,1418|1423,1424]" open[1239,1426|1240,1243|1424,1425]/ close[1426,1430|1428,1429] close[1430,1435|1432,1434] close[1435,1441|1437,1440] close[1441,1447|1443,1446] text[1447,1448] end=1448
```

## parses: tree

```
Document[0,1448]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,44] name="img" selfClosing name[1,4] content[44,44] startTag[0,44]
        attributes: Attribute[5,43] name="class" value="\n                     foo\nbar\n" name[5,10] value[12,42]
      childNodes[1]: Text[44,46] value="\n\n"
      childNodes[2]: Element[46,62] name="img" selfClosing name[47,50] content[62,62] startTag[46,62]
        attributes: Attribute[51,61] name="class" value="  " name[51,56] value[58,60]
      childNodes[3]: Text[62,63] value="\n"
      childNodes[4]: Element[63,74] name="img" selfClosing name[64,67] content[74,74] startTag[63,74]
        attributes: Attribute[68,73] name="class" name[68,73]
      childNodes[5]: Text[74,76] value="\n\n"
      childNodes[6]: Element[76,495] name="img" selfClosing name[77,80] content[495,495] startTag[76,495]
        attributes: Attribute[81,494] name="class" value="\nlooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong\na-long-long-long-long-long-class-name\nanother-long-long-long-class-name\n                     foo bar\nfoo bar\n                     foo bar\nfoo bar\n                     foo bar\nfoo bar\n                     foo bar\nfoo bar\n                     foo bar\nfoo bar\n                     foo bar\nfoo bar\n                     foo bar\n" name[81,86] value[88,493]
      childNodes[7]: Text[495,497] value="\n\n"
      childNodes[8]: Element[497,527] name="img" selfClosing name[498,501] content[527,527] startTag[497,527]
        attributes: Attribute[502,526] name="class" value="{{ ...classes }}" name[502,507] value[509,525]
      childNodes[9]: Text[527,528] value="\n"
      childNodes[10]: Element[528,566] name="img" selfClosing name[529,532] content[566,566] startTag[528,566]
        attributes: Attribute[533,565] name="class" value="foo bar {{ otherClass }}" name[533,538] value[540,564]
      childNodes[11]: Text[566,568] value="\n\n"
      childNodes[12]: Comment[568,584] value=" escaped "
      childNodes[13]: Text[584,585] value="\n"
      childNodes[14]: Comment[585,673] value=" from: https://developer.mozilla.org/en-US/docs/Web/API/CSS/escape#Basic_results "
      childNodes[15]: Text[673,674] value="\n"
      childNodes[16]: Element[674,728] name="img" selfClosing name[675,678] content[728,728] startTag[674,728]
        attributes: Attribute[679,727] name="class" value="\n\\.foo\\#bar\n\\(\\)\\[\\]\\{\\}\n--a\n\\30\n\\ufffd\n" name[679,684] value[686,726]
      childNodes[17]: Text[728,730] value="\n\n"
      childNodes[18]: Comment[730,757] value=" from yahoo website "
      childNodes[19]: Text[757,758] value="\n"
      childNodes[20]: Element[758,1447] name="div" name[759,762] content[987,1441] startTag[758,987] endTag[1441,1447]
        attributes[0]: Attribute[763,782] name="id" value="header-wrapper" name[763,765] value[767,781]
        attributes[1]: Attribute[783,986] name="class" value="Bgc(#fff) Bdbc(t) Bdbs(s) Bdbw(1px) D(tb) Pos(f) Tbl(f) W(100%) Z(4)\nhas-scrolled_Bdc($c-fuji-grey-d) Scrolling_Bdc($c-fuji-grey-d) has-scrolled_Bxsh($headerShadow)\nScrolling_Bxsh($headerShadow) " name[783,788] value[790,985]
        childNodes[0]: Text[987,988] value="\n"
        childNodes[1]: Element[988,1441] name="div" name[989,992] content[1085,1435] startTag[988,1085] endTag[1435,1441]
          attributes: Attribute[993,1083] name="class" value="Bgc(#fff) M(a) Maw(1301px) Miw(1000px) Pb(12px) Pt(22px) Pos(r) TranslateZ(0) Z(6)" name[993,998] value[1000,1082]
          childNodes: Element[1085,1435] name="h1" name[1086,1088] content[1123,1430] startTag[1085,1123] endTag[1430,1435]
            attributes: Attribute[1089,1122] name="class" value="Fz(0) Pstart(15px) Pos(a)" name[1089,1094] value[1096,1121]
            childNodes: Element[1123,1430] name="a" name[1124,1125] content[1238,1426] startTag[1123,1238] endTag[1426,1430]
              attributes[0]: Attribute[1126,1142] name="id" value="header-logo" name[1126,1128] value[1130,1141]
              attributes[1]: Attribute[1143,1172] name="href" value="https://www.yahoo.com/" name[1143,1147] value[1149,1171]
              attributes[2]: Attribute[1173,1192] name="class" value="D(b) Pos(r)" name[1173,1178] value[1180,1191]
              attributes[3]: Attribute[1193,1237] name="data-ylk" value="elm:img;elmt:logo;sec:hd;slk:logo" name[1193,1201] value[1203,1236]
              childNodes[0]: Text[1238,1239] value="\n"
              childNodes[1]: Element[1239,1426] name="img" selfClosing name[1240,1243] content[1426,1426] startTag[1239,1426]
                attributes[0]: Attribute[1244,1302] name="class" value="H(27px)!--sm1024 Mt(9px)!--sm1024 W(90px)!--sm1024" name[1244,1249] value[1251,1301]
                attributes[1]: Attribute[1303,1384] name="src" value="https://s.yimg.com/rz/p/yahoo_frontpage_en-US_s_f_p_205x58_frontpage_2x.png" name[1303,1306] value[1308,1383]
                attributes[2]: Attribute[1385,1398] name="height" value="58px" name[1385,1391] value[1393,1397]
                attributes[3]: Attribute[1399,1412] name="width" value="205px" name[1399,1404] value[1406,1411]
                attributes[4]: Attribute[1413,1424] name="alt" value="Yahoo" name[1413,1416] value[1418,1423]
      childNodes[21]: Text[1447,1448] value="\n"
```

## parses: errors

```
warning[0,44]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img class="
                     foo
bar
">

<img class="  ">
<img class>

<img class="
looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong
a-long-long-long-long-long-class-name
another-long-long-long-class-name
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
">

<img class="{{ ...classes }}">
<img class="foo bar {{ otherClass }}">

<!-- escaped -->
<!-- from: https://developer.mozilla.org/en-US/docs/Web/API/CSS/escape#Basic_results -->
<img class="
\.foo\#bar
\(\)\[\]\{\}
--a
\30
\ufffd
">

<!-- from yahoo website -->
<div
  id="header-wrapper"
  class="Bgc(#fff) Bdbc(t) Bdbs(s) Bdbw(1px) D(tb) Pos(f) Tbl(f) W(100%) Z(4)
has-scrolled_Bdc($c-fuji-grey-d) Scrolling_Bdc($c-fuji-grey-d) has-scrolled_Bxsh($headerShadow)
Scrolling_Bxsh($headerShadow) "
>
<div
  class="Bgc(#fff) M(a) Maw(1301px) Miw(1000px) Pb(12px) Pt(22px) Pos(r) TranslateZ(0) Z(6)"
><h1 class="Fz(0) Pstart(15px) Pos(a)"><a
  id="header-logo" href="https://www.yahoo.com/" class="D(b) Pos(r)"
  data-ylk="elm:img;elmt:logo;sec:hd;slk:logo"
>
<img
  class="H(27px)!--sm1024 Mt(9px)!--sm1024 W(90px)!--sm1024"
  src="https://s.yimg.com/rz/p/yahoo_frontpage_en-US_s_f_p_205x58_frontpage_2x.png"
  height="58px" width="205px" alt="Yahoo"
/></a></h1></div></div>

```

## prints {"mode":"minify"}: code

```
<img class="foo bar">

<img class>
<img class>

<img class="looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong a-long-long-long-long-long-class-name another-long-long-long-class-name foo bar">

<img class="{{ ...classes }}">
<img class="foo bar {{ otherClass }}">



<img class="\.foo\#bar \(\)\[\]\{\} --a \30 \ufffd">


<div id=header-wrapper class="Bgc(#fff) Bdbc(t) Bdbs(s) Bdbw(1px) D(tb) Pos(f) Tbl(f) W(100%) Z(4) has-scrolled_Bdc($c-fuji-grey-d) Scrolling_Bdc($c-fuji-grey-d) has-scrolled_Bxsh($headerShadow) Scrolling_Bxsh($headerShadow)">
<div class="Bgc(#fff) M(a) Maw(1301px) Miw(1000px) Pb(12px) Pt(22px) Pos(r) TranslateZ(0) Z(6)"><h1 class="Fz(0) Pstart(15px) Pos(a)"><a id=header-logo href=https://www.yahoo.com/ class="D(b) Pos(r)" data-ylk=elm:img;elmt:logo;sec:hd;slk:logo>
<img class="H(27px)!--sm1024 Mt(9px)!--sm1024 W(90px)!--sm1024" src=https://s.yimg.com/rz/p/yahoo_frontpage_en-US_s_f_p_205x58_frontpage_2x.png height=58px width=205px alt=Yahoo></a></h1></div></div>

```

## prints {"mode":"copy"}: code

```
<img class="
                     foo
bar
">

<img class="  ">
<img class>

<img class="
looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong
a-long-long-long-long-long-class-name
another-long-long-long-class-name
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
foo bar
                     foo bar
">

<img
class="{{ ...classes }}">
<img
class="foo bar {{ otherClass }}">

<!-- escaped -->
<!-- from: https://developer.mozilla.org/en-US/docs/Web/API/CSS/escape#Basic_results -->
<img class="
\.foo\#bar
\(\)\[\]\{\}
--a
\30
\ufffd
">

<!-- from yahoo website -->
<div id="header-wrapper" class="Bgc(#fff) Bdbc(t) Bdbs(s) Bdbw(1px) D(tb) Pos(f) Tbl(f) W(100%) Z(4)
has-scrolled_Bdc($c-fuji-grey-d) Scrolling_Bdc($c-fuji-grey-d) has-scrolled_Bxsh($headerShadow)
Scrolling_Bxsh($headerShadow) ">
<div class="Bgc(#fff) M(a) Maw(1301px) Miw(1000px) Pb(12px) Pt(22px) Pos(r) TranslateZ(0) Z(6)"
><h1 class="Fz(0) Pstart(15px) Pos(a)"><a id="header-logo"
href="https://www.yahoo.com/" class="D(b) Pos(r)" data-ylk="elm:img;elmt:logo;sec:hd;slk:logo">
<img class="H(27px)!--sm1024 Mt(9px)!--sm1024 W(90px)!--sm1024"
src="https://s.yimg.com/rz/p/yahoo_frontpage_en-US_s_f_p_205x58_frontpage_2x.png" height="58px"
width="205px" alt="Yahoo"/></a></h1></div></div>

```
