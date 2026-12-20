## tokenizes: tokens

```
open[0,6|1,5] warning[6,15]:cdata-in-html-content comment[6,23|8,22|6,8]<! text[23,33] close[33,42|35,41] text[42,45] close[45,52|47,51] text[52,53] open[53,59|54,58] warning[59,68]:cdata-in-html-content comment[59,72|61,71|59,61]<! text[72,75] warning[75,84]:cdata-in-html-content comment[75,88|77,87|75,77]<! close[88,95|90,94] text[95,96] open[96,102|97,101] warning[102,111]:cdata-in-html-content comment[102,115|104,114|102,104]<! text[115,116] open[116,120|117,119] text[120,121] warning[121,130]:cdata-in-html-content comment[121,134|123,133|121,123]<! close[134,141|136,140] text[141,143] open[143,149|144,148] warning[149,158]:cdata-in-html-content comment[149,166|151,165|149,151]<! text[166,230] close[230,239|232,238] text[239,242] close[242,249|244,248] text[249,250] open[250,256|251,255] warning[256,265]:cdata-in-html-content comment[256,269|258,268|256,258]<! text[269,365] warning[365,374]:cdata-in-html-content comment[365,378|367,377|365,367]<! close[378,385|380,384] text[385,386] open[386,392|387,391] warning[392,401]:cdata-in-html-content comment[392,405|394,404|392,394]<! text[405,406] open[406,410|407,409] text[410,412] open[412,416|413,415] text[416,418] open[418,422|419,421] text[422,424] open[424,428|425,427] text[428,430] open[430,434|431,433] text[434,436] open[436,440|437,439] text[440,442] open[442,446|443,445] text[446,448] open[448,452|449,451] text[452,454] open[454,458|455,457] text[458,460] open[460,464|461,463] text[464,466] open[466,470|467,469] text[470,471] warning[471,480]:cdata-in-html-content comment[471,484|473,483|471,473]<! close[484,491|486,490] text[491,493] open[493,498|494,497] warning[498,507]:cdata-in-html-content comment[498,515|500,514|498,500]<! text[515,579] close[579,588|581,587] text[588,591] close[591,597|593,596] text[597,598] open[598,603|599,602] warning[603,612]:cdata-in-html-content comment[603,616|605,615|603,605]<! text[616,712] warning[712,721]:cdata-in-html-content comment[712,725|714,724|712,714]<! close[725,731|727,730] text[731,732] open[732,737|733,736] warning[737,746]:cdata-in-html-content comment[737,750|739,749|737,739]<! text[750,751] open[751,755|752,754] text[755,757] open[757,761|758,760] text[761,763] open[763,767|764,766] text[767,769] open[769,773|770,772] text[773,775] open[775,779|776,778] text[779,781] open[781,785|782,784] text[785,787] open[787,791|788,790] text[791,793] open[793,797|794,796] text[797,799] open[799,803|800,802] text[803,805] open[805,809|806,808] text[809,811] open[811,815|812,814] text[815,816] warning[816,825]:cdata-in-html-content comment[816,829|818,828|816,818]<! close[829,835|831,834] text[835,836] end=836
```

## parses: tree

```
Document[0,836]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,52] name="span" name[1,5] content[6,45] startTag[0,6] endTag[45,52]
        childNodes[0]: Comment[6,23] value="[CDATA[<sender"
        childNodes[1]: Text[23,45] value="John Smith]]>"
      childNodes[1]: Text[52,53] value="\n"
      childNodes[2]: Element[53,95] name="span" name[54,58] content[59,88] startTag[53,59] endTag[88,95]
        childNodes[0]: Comment[59,72] value="[CDATA[1]]"
        childNodes[1]: Text[72,75] value=" a "
        childNodes[2]: Comment[75,88] value="[CDATA[2]]"
      childNodes[3]: Text[95,96] value="\n"
      childNodes[4]: Element[96,141] name="span" name[97,101] content[102,134] startTag[96,102] endTag[134,141]
        childNodes[0]: Comment[102,115] value="[CDATA[1]]"
        childNodes[1]: Text[115,116] value=" "
        childNodes[2]: Element[116,120] name="br" selfClosing name[117,119] content[120,120] startTag[116,120]
        childNodes[3]: Text[120,121] value=" "
        childNodes[4]: Comment[121,134] value="[CDATA[2]]"
      childNodes[5]: Text[141,143] value="\n\n"
      childNodes[6]: Element[143,249] name="span" name[144,148] content[149,242] startTag[143,149] endTag[242,249]
        childNodes[0]: Comment[149,166] value="[CDATA[<sender"
        childNodes[1]: Text[166,242] value="John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith]]>"
      childNodes[7]: Text[249,250] value="\n"
      childNodes[8]: Element[250,385] name="span" name[251,255] content[256,378] startTag[250,256] endTag[378,385]
        childNodes[0]: Comment[256,269] value="[CDATA[1]]"
        childNodes[1]: Text[269,365] value=" text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text "
        childNodes[2]: Comment[365,378] value="[CDATA[2]]"
      childNodes[9]: Text[385,386] value="\n"
      childNodes[10]: Element[386,491] name="span" name[387,391] content[392,484] startTag[386,392] endTag[484,491]
        childNodes[0]: Comment[392,405] value="[CDATA[1]]"
        childNodes[1]: Text[405,406] value=" "
        childNodes[2]: Element[406,410] name="br" selfClosing name[407,409] content[410,410] startTag[406,410]
        childNodes[3]: Text[410,412] value="  "
        childNodes[4]: Element[412,416] name="br" selfClosing name[413,415] content[416,416] startTag[412,416]
        childNodes[5]: Text[416,418] value="  "
        childNodes[6]: Element[418,422] name="br" selfClosing name[419,421] content[422,422] startTag[418,422]
        childNodes[7]: Text[422,424] value="  "
        childNodes[8]: Element[424,428] name="br" selfClosing name[425,427] content[428,428] startTag[424,428]
        childNodes[9]: Text[428,430] value="  "
        childNodes[10]: Element[430,434] name="br" selfClosing name[431,433] content[434,434] startTag[430,434]
        childNodes[11]: Text[434,436] value="  "
        childNodes[12]: Element[436,440] name="br" selfClosing name[437,439] content[440,440] startTag[436,440]
        childNodes[13]: Text[440,442] value="  "
        childNodes[14]: Element[442,446] name="br" selfClosing name[443,445] content[446,446] startTag[442,446]
        childNodes[15]: Text[446,448] value="  "
        childNodes[16]: Element[448,452] name="br" selfClosing name[449,451] content[452,452] startTag[448,452]
        childNodes[17]: Text[452,454] value="  "
        childNodes[18]: Element[454,458] name="br" selfClosing name[455,457] content[458,458] startTag[454,458]
        childNodes[19]: Text[458,460] value="  "
        childNodes[20]: Element[460,464] name="br" selfClosing name[461,463] content[464,464] startTag[460,464]
        childNodes[21]: Text[464,466] value="  "
        childNodes[22]: Element[466,470] name="br" selfClosing name[467,469] content[470,470] startTag[466,470]
        childNodes[23]: Text[470,471] value=" "
        childNodes[24]: Comment[471,484] value="[CDATA[2]]"
      childNodes[11]: Text[491,493] value="\n\n"
      childNodes[12]: Element[493,597] name="div" name[494,497] content[498,591] startTag[493,498] endTag[591,597]
        childNodes[0]: Comment[498,515] value="[CDATA[<sender"
        childNodes[1]: Text[515,591] value="John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith]]>"
      childNodes[13]: Text[597,598] value="\n"
      childNodes[14]: Element[598,731] name="div" name[599,602] content[603,725] startTag[598,603] endTag[725,731]
        childNodes[0]: Comment[603,616] value="[CDATA[1]]"
        childNodes[1]: Text[616,712] value=" text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text "
        childNodes[2]: Comment[712,725] value="[CDATA[2]]"
      childNodes[15]: Text[731,732] value="\n"
      childNodes[16]: Element[732,835] name="div" name[733,736] content[737,829] startTag[732,737] endTag[829,835]
        childNodes[0]: Comment[737,750] value="[CDATA[1]]"
        childNodes[1]: Text[750,751] value=" "
        childNodes[2]: Element[751,755] name="br" selfClosing name[752,754] content[755,755] startTag[751,755]
        childNodes[3]: Text[755,757] value="  "
        childNodes[4]: Element[757,761] name="br" selfClosing name[758,760] content[761,761] startTag[757,761]
        childNodes[5]: Text[761,763] value="  "
        childNodes[6]: Element[763,767] name="br" selfClosing name[764,766] content[767,767] startTag[763,767]
        childNodes[7]: Text[767,769] value="  "
        childNodes[8]: Element[769,773] name="br" selfClosing name[770,772] content[773,773] startTag[769,773]
        childNodes[9]: Text[773,775] value="  "
        childNodes[10]: Element[775,779] name="br" selfClosing name[776,778] content[779,779] startTag[775,779]
        childNodes[11]: Text[779,781] value="  "
        childNodes[12]: Element[781,785] name="br" selfClosing name[782,784] content[785,785] startTag[781,785]
        childNodes[13]: Text[785,787] value="  "
        childNodes[14]: Element[787,791] name="br" selfClosing name[788,790] content[791,791] startTag[787,791]
        childNodes[15]: Text[791,793] value="  "
        childNodes[16]: Element[793,797] name="br" selfClosing name[794,796] content[797,797] startTag[793,797]
        childNodes[17]: Text[797,799] value="  "
        childNodes[18]: Element[799,803] name="br" selfClosing name[800,802] content[803,803] startTag[799,803]
        childNodes[19]: Text[803,805] value="  "
        childNodes[20]: Element[805,809] name="br" selfClosing name[806,808] content[809,809] startTag[805,809]
        childNodes[21]: Text[809,811] value="  "
        childNodes[22]: Element[811,815] name="br" selfClosing name[812,814] content[815,815] startTag[811,815]
        childNodes[23]: Text[815,816] value=" "
        childNodes[24]: Comment[816,829] value="[CDATA[2]]"
      childNodes[17]: Text[835,836] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,15]:cdata-in-html-content warning[33,42]:unexpected-end-tag warning[59,68]:cdata-in-html-content warning[75,84]:cdata-in-html-content warning[102,111]:cdata-in-html-content warning[121,130]:cdata-in-html-content warning[149,158]:cdata-in-html-content warning[230,239]:unexpected-end-tag warning[256,265]:cdata-in-html-content warning[365,374]:cdata-in-html-content warning[392,401]:cdata-in-html-content warning[471,480]:cdata-in-html-content warning[498,507]:cdata-in-html-content warning[579,588]:unexpected-end-tag warning[603,612]:cdata-in-html-content warning[712,721]:cdata-in-html-content warning[737,746]:cdata-in-html-content warning[816,825]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<span><![CDATA[<sender>John Smith</sender>]]></span>
<span><![CDATA[1]]> a <![CDATA[2]]></span>
<span><![CDATA[1]]> <br /> <![CDATA[2]]></span>

<span
  ><![CDATA[<sender>John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith</sender>]]></span
>
<span
  ><![CDATA[1]]> text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text <![CDATA[2]]></span
>
<span
  ><![CDATA[1]]> <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br /> <![CDATA[2]]></span
>

<div
  ><![CDATA[<sender>John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith</sender>]]></div
>
<div
  ><![CDATA[1]]> text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text <![CDATA[2]]></div
>
<div
  ><![CDATA[1]]> <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br />  <br /> <![CDATA[2]]></div
>

```

## prints {"mode":"minify"}: code

```
<span>John Smith]]></span>
<span> a </span>
<span> <br> </span>

<span>John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith]]></span>
<span> text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text </span>
<span> <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br> </span>

<div>John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith]]></div>
<div> text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text </div>
<div> <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br> </div>

```

## prints {"mode":"copy"}: code

```
<span><![CDATA[<sender>John Smith</sender>]]></span>
<span><![CDATA[1]]> a <![CDATA[2]]></span>
<span><![CDATA[1]]> <br> <![CDATA[2]]></span>

<span><![CDATA[<sender>John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith</sender>]]></span>
<span><![CDATA[1]]> text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text <![CDATA[2]]></span>
<span><![CDATA[1]]> <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br> <![CDATA[2]]></span>

<div><![CDATA[<sender>John Smith Smith Smith Smith Smith Smith Smith Smith Smith Smith</sender>]]></div>
<div><![CDATA[1]]> text  text  text  text  text  text  text  text  text  text  text  text  text  text  text  text <![CDATA[2]]></div>
<div><![CDATA[1]]> <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br> <![CDATA[2]]></div>

```
