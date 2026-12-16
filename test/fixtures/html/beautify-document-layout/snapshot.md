## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,23|25,43|24,25|43,44]" attr[45,50|52,68|51,52|68,69]" attr[70,80|82,96|81,82|96,97]" open[15,98|16,17] text[98,104] open[104,107|105,106] text[107,112] close[112,116|114,115] text[116,117] close[117,121|119,120] attr[126,131|133,151|132,133|151,152]" attr[153,158|160,176|159,160|176,177]" open[121,178|122,125] text[178,192] close[192,198|194,197] attr[206,215|217,235|216,217|235,236]" open[198,237|199,205] text[237,267] close[267,276|269,275] attr[283,291|-1,-1] attr[292,301|302,320] open[276,321|277,282] attr[324,328|329,331] open[321,332|322,323] text[332,336] close[336,340|338,339] text[340,341] attr[346,351|353,361|352,353|361,362]" attr[363,368|372,388|371,372|388,389]' open[341,390|342,345] text[390,391] open[391,395|392,394] close[395,401|397,400] text[401,402] open[402,407|403,406] open[407,410|408,409] text[410,411] close[411,415|413,414] open[415,418|416,417] text[418,419] close[419,423|421,422] close[423,429|425,428] text[429,430] attr[435,440|442,456|441,442|456,457]" open[430,458|431,434] text[458,459] close[459,465|461,464] attr[470,475|477,491|476,477|491,492]" open[465,493|466,469] text[493,494] close[494,500|496,499] text[500,501] attr[506,511|513,533|512,513|533,534]" open[501,535|502,505] text[535,538] close[538,544|540,543] attr[549,554|556,576|555,556|576,577]" open[544,578|545,548] text[578,586] close[586,592|588,591] text[592,593] open[593,596|594,595] text[596,604] open[604,610|605,609] text[610,616] close[616,623|618,622] open[623,629|624,628] text[629,637] close[637,644|639,643] text[644,645] open[645,651|646,650] text[651,660] close[660,667|662,666] comment[667,680|671,677|667,671]<!-- text[680,683] close[683,687|685,686] text[687,688] open[688,691|689,690] warning[745,746]:absence-of-digits-in-numeric-character-reference text[691,750] close[750,754|752,753] text[754,755] open[755,760|756,759] text[760,786] close[786,792|788,791] open[792,797|793,796] text[797,813] close[813,819|815,818] open[819,829|820,828] text[829,844] close[844,855|846,854] text[855,856] attr[861,868|870,879|869,870|879,880]" open[856,881|857,860] attr[897,899|901,911|900,901|911,912]' open[881,913|882,896] close[913,930|915,929] close[930,936|932,935] text[936,937] open[937,943|938,942] warning[943,952]:cdata-in-html-content comment[943,960|945,959|943,945]<! text[960,970] close[970,979|972,978] text[979,982] close[982,989|984,988] text[989,990] open[990,996|991,995] open[996,1003|997,1002] attr[1011,1016|1018,1022|1017,1018|1022,1023]" open[1003,1024|1004,1010] text[1024,1031] close[1031,1040|1033,1039] attr[1052,1057|1059,1063|1058,1059|1063,1064]" open[1040,1067|1041,1051|1065,1066]/ close[1067,1075|1069,1074] close[1075,1082|1077,1081] text[1082,1083] attr[1093,1097|1099,1101|1098,1099|1101,1102]" attr[1103,1107|1109,1111|1108,1109|1111,1112]" attr[1113,1117|1119,1123|1118,1119|1123,1124]" open[1083,1125|1084,1092] text[1125,1144] close[1144,1155|1146,1154] text[1155,1156] attr[1162,1167|1169,1173|1168,1169|1173,1174]" open[1156,1175|1157,1161] attr[1181,1186|1188,1196|1187,1188|1196,1197]" open[1175,1198|1176,1180] attr[1204,1209|1211,1223|1210,1211|1223,1224]" open[1198,1225|1199,1203] text[1225,1226] close[1226,1233|1228,1232] attr[1239,1244|1246,1262|1245,1246|1262,1263]" open[1233,1264|1234,1238] text[1264,1265] close[1265,1272|1267,1271] close[1272,1279|1274,1278] attr[1285,1290|1292,1300|1291,1292|1300,1301]" open[1279,1302|1280,1284] attr[1308,1313|1315,1337|1314,1315|1337,1338]" open[1302,1339|1303,1307] text[1339,1340] close[1340,1347|1342,1346] attr[1353,1358|1360,1372|1359,1360|1372,1373]" open[1347,1374|1348,1352] text[1374,1375] close[1375,1382|1377,1381] close[1382,1389|1384,1388] close[1389,1396|1391,1395] text[1396,1397] end=1397
```

## parses: tree

```
Document[0,1397]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,121] name="p" name[16,17] content[98,117] startTag[15,98] endTag[117,121]
        attributes[0]: Attribute[18,44] name="class" value="first second third" name[18,23] value[25,43]
        attributes[1]: Attribute[45,69] name="title" value="a quoted > value" name[45,50] value[52,68]
        attributes[2]: Attribute[70,97] name="data-lines" value="first\n  second" name[70,80] value[82,96]
        childNodes[0]: Text[98,104] value="Hello "
        childNodes[1]: Element[104,116] name="b" name[105,106] content[107,112] startTag[104,107] endTag[112,116]
          childNodes: Text[107,112] value="world"
        childNodes[2]: Text[116,117] value="!"
      childNodes[1]: Element[121,198] name="pre" name[122,125] content[178,192] startTag[121,178] endTag[192,198]
        attributes[0]: Attribute[126,152] name="class" value="first second third" name[126,131] value[133,151]
        attributes[1]: Attribute[153,177] name="title" value="a long attribute" name[153,158] value[160,176]
        childNodes: Text[178,192] value="first\n  second"
      childNodes[2]: Element[198,276] name="script" name[199,205] content[237,267] startTag[198,237] endTag[267,276]
        attributes: Attribute[206,236] name="data-name" value="first second third" name[206,215] value[217,235]
        childNodes: Text[237,267] value="const text = `first\n  second`;"
      childNodes[3]: Element[276,321] name="input" selfClosing name[277,282] content[321,321] startTag[276,321]
        attributes[0]: Attribute[283,291] name="disabled" name[283,291]
        attributes[1]: Attribute[292,320] name="data-name" value="first-second-third" name[292,301] value[302,320]
      childNodes[4]: Element[321,340] name="a" name[322,323] content[332,336] startTag[321,332] endTag[336,340]
        attributes: Attribute[324,331] name="href" value="x/" name[324,328] value[329,331]
        childNodes: Text[332,336] value="text"
      childNodes[5]: Text[340,341] value="\n"
      childNodes[6]: Element[341,401] name="div" name[342,345] content[390,395] startTag[341,390] endTag[395,401]
        attributes[0]: Attribute[346,362] name="class" value="mY-ClAsS" name[346,351] value[353,361]
        attributes[1]: Attribute[363,389] name="title" value="a \"quote\" €" name[363,368] value[372,388]
        childNodes[0]: Text[390,391] value="A"
        childNodes[1]: Element[391,395] name="br" selfClosing name[392,394] content[395,395] startTag[391,395]
      childNodes[7]: Text[401,402] value="\n"
      childNodes[8]: Element[402,429] name="div" name[403,406] content[407,423] startTag[402,407] endTag[423,429]
        childNodes[0]: Element[407,415] name="p" name[408,409] content[410,411] startTag[407,410] endTag[411,415]
          childNodes: Text[410,411] value="A"
        childNodes[1]: Element[415,423] name="p" name[416,417] content[418,419] startTag[415,418] endTag[419,423]
          childNodes: Text[418,419] value="B"
      childNodes[9]: Text[429,430] value="\n"
      childNodes[10]: Element[430,465] name="div" name[431,434] content[458,459] startTag[430,458] endTag[459,465]
        attributes: Attribute[435,457] name="style" value="display:inline" name[435,440] value[442,456]
        childNodes: Text[458,459] value="A"
      childNodes[11]: Element[465,500] name="div" name[466,469] content[493,494] startTag[465,493] endTag[494,500]
        attributes: Attribute[470,492] name="style" value="display:inline" name[470,475] value[477,491]
        childNodes: Text[493,494] value="B"
      childNodes[12]: Text[500,501] value="\n"
      childNodes[13]: Element[501,544] name="div" name[502,505] content[535,538] startTag[501,535] endTag[538,544]
        attributes: Attribute[506,534] name="style" value="white-space:pre-line" name[506,511] value[513,533]
        childNodes: Text[535,538] value="A\nB"
      childNodes[14]: Element[544,592] name="div" name[545,548] content[578,586] startTag[544,578] endTag[586,592]
        attributes: Attribute[549,577] name="style" value="white-space:pre-wrap" name[549,554] value[556,576]
        childNodes: Text[578,586] value="A   B\n C"
      childNodes[15]: Text[592,593] value="\n"
      childNodes[16]: Element[593,687] name="p" name[594,595] content[596,683] startTag[593,596] endTag[683,687]
        childNodes[0]: Text[596,604] value="A   B\n C"
        childNodes[1]: Element[604,623] name="span" name[605,609] content[610,616] startTag[604,610] endTag[616,623]
          childNodes: Text[610,616] value="joined"
        childNodes[2]: Element[623,644] name="span" name[624,628] content[629,637] startTag[623,629] endTag[637,644]
          childNodes: Text[629,637] value="together"
        childNodes[3]: Text[644,645] value=" "
        childNodes[4]: Element[645,667] name="span" name[646,650] content[651,660] startTag[645,651] endTag[660,667]
          childNodes: Text[651,660] value="separated"
        childNodes[5]: Comment[667,680] value=" note "
        childNodes[6]: Text[680,683] value="end"
      childNodes[17]: Text[687,688] value="\n"
      childNodes[18]: Element[688,754] name="p" name[689,690] content[691,750] startTag[688,691] endTag[750,754]
        childNodes: Text[691,750] value="€ € €     & < &#x; &am"
      childNodes[19]: Text[754,755] value="\n"
      childNodes[20]: Element[755,792] name="pre" name[756,759] content[760,786] startTag[755,760] endTag[786,792]
        childNodes: Text[760,786] value="€  €\n   "
      childNodes[21]: Element[792,819] name="pre" name[793,796] content[797,813] startTag[792,797] endTag[813,819]
        childNodes: Text[797,813] value="\n€"
      childNodes[22]: Element[819,855] name="textarea" name[820,828] content[829,844] startTag[819,829] endTag[844,855]
        childNodes: Text[829,844] value="€"
      childNodes[23]: Text[855,856] value="\n"
      childNodes[24]: Element[856,936] name="svg" svg name[857,860] content[881,930] startTag[856,881] endTag[930,936]
        attributes: Attribute[861,880] name="viewBox" value="0 0 10 10" name[861,868] value[870,879]
        childNodes: Element[881,930] name="linearGradient" svg name[882,896] content[913,930] startTag[881,913]
          attributes: Attribute[897,912] name="id" value="MyGradient" name[897,899] value[901,911]
      childNodes[25]: Text[936,937] value="\n"
      childNodes[26]: Element[937,989] name="span" name[938,942] content[943,982] startTag[937,943] endTag[982,989]
        childNodes[0]: Comment[943,960] value="[CDATA[<sender"
        childNodes[1]: Text[960,982] value="John Smith]]>"
      childNodes[27]: Text[989,990] value="\n"
      childNodes[28]: Element[990,1082] name="math" mathml name[991,995] content[996,1075] startTag[990,996] endTag[1075,1082]
        childNodes: Element[996,1075] name="mtext" mathml name[997,1002] content[1003,1067] startTag[996,1003] endTag[1067,1075]
          childNodes[0]: Element[1003,1040] name="mglyph" mathml name[1004,1010] content[1024,1031] startTag[1003,1024] endTag[1031,1040]
            attributes: Attribute[1011,1023] name="class" value="A  B" name[1011,1016] value[1018,1022]
            childNodes: Text[1024,1031] value=" A  \n B"
          childNodes[1]: Element[1040,1067] name="malignmark" mathml name[1041,1051] content[1067,1067] startTag[1040,1067]
            attributes: Attribute[1052,1064] name="class" value="C  D" name[1052,1057] value[1059,1063]
      childNodes[29]: Text[1082,1083] value="\n"
      childNodes[30]: Element[1083,1155] name="textarea" name[1084,1092] content[1125,1144] startTag[1083,1125] endTag[1144,1155]
        attributes[0]: Attribute[1093,1102] name="rows" value="10" name[1093,1097] value[1099,1101]
        attributes[1]: Attribute[1103,1112] name="cols" value="45" name[1103,1107] value[1109,1111]
        attributes[2]: Attribute[1113,1124] name="name" value="text" name[1113,1117] value[1119,1123]
        childNodes: Text[1125,1144] value="  keep this value\n"
      childNodes[31]: Text[1155,1156] value="\n"
      childNodes[32]: Element[1156,1396] name="span" name[1157,1161] content[1175,1389] startTag[1156,1175] endTag[1389,1396]
        attributes: Attribute[1162,1174] name="class" value="word" name[1162,1167] value[1169,1173]
        childNodes[0]: Element[1175,1279] name="span" name[1176,1180] content[1198,1272] startTag[1175,1198] endTag[1272,1279]
          attributes: Attribute[1181,1197] name="class" value="syllable" name[1181,1186] value[1188,1196]
          childNodes[0]: Element[1198,1233] name="span" name[1199,1203] content[1225,1226] startTag[1198,1225] endTag[1226,1233]
            attributes: Attribute[1204,1224] name="class" value="letter vowel" name[1204,1209] value[1211,1223]
            childNodes: Text[1225,1226] value="i"
          childNodes[1]: Element[1233,1272] name="span" name[1234,1238] content[1264,1265] startTag[1233,1264] endTag[1265,1272]
            attributes: Attribute[1239,1263] name="class" value="letter consonant" name[1239,1244] value[1246,1262]
            childNodes: Text[1264,1265] value="p"
        childNodes[1]: Element[1279,1389] name="span" name[1280,1284] content[1302,1382] startTag[1279,1302] endTag[1382,1389]
          attributes: Attribute[1285,1301] name="class" value="syllable" name[1285,1290] value[1292,1300]
          childNodes[0]: Element[1302,1347] name="span" name[1303,1307] content[1339,1340] startTag[1302,1339] endTag[1340,1347]
            attributes: Attribute[1308,1338] name="class" value="letter consonant onset" name[1308,1313] value[1315,1337]
            childNodes: Text[1339,1340] value="s"
          childNodes[1]: Element[1347,1382] name="span" name[1348,1352] content[1374,1375] startTag[1347,1374] endTag[1375,1382]
            attributes: Attribute[1353,1373] name="class" value="letter vowel" name[1353,1358] value[1360,1372]
            childNodes: Text[1374,1375] value="u"
      childNodes[33]: Text[1396,1397] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p
  class="first second third"
  title="a quoted > value"
  data-lines="first
  second"
  >Hello <b>world</b>!</p
><pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name="first-second-third" /><a href="x/"
  >text</a
>
<div class="mY-ClAsS" title='a "quote" &euro;'>A<br /></div>
<div><p>A</p><p>B</p></div>
<div style="display:inline">A</div><div style="display:inline">B</div>
<div style="white-space:pre-line">A
B</div><div style="white-space:pre-wrap">A   B
 C</div>
<p>A   B
 C<span>joined</span><span>together</span> <span>separated</span><!-- note -->end</p>
<p>€ € €     &amp; &lt; &amp;#x; &amp;am</p>
<pre>
&euro;  &#x20AC;
  &nbsp;</pre><pre>
&#10;&euro;</pre><textarea>&euro;</textarea>
<svg viewBox="0 0 10 10"><linearGradient id="MyGradient"></linearGradient></svg>
<span><![CDATA[<sender>John Smith</sender>]]></span>
<math><mtext><mglyph class="A  B"> A  
 B</mglyph><malignmark class="C  D" /></mtext></math>
<textarea rows="10" cols="45" name="text">
  keep this value
</textarea>
<span class="word"
  ><span class="syllable"
    ><span class="letter vowel">i</span
    ><span class="letter consonant">p</span></span
  ><span class="syllable"
    ><span class="letter consonant onset">s</span
    ><span class="letter vowel">u</span></span
  ></span
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><p class="first second third" title="a quoted > value" data-lines="first
  second">Hello <b>world</b>!<pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name=first-second-third><a href=x/>text</a>
<div class=mY-ClAsS title='a "quote" €'>A<br></div>
<div><p>A<p>B</div>
<div style=display:inline>A</div><div style=display:inline>B</div>
<div style=white-space:pre-line>A
B</div><div style=white-space:pre-wrap>A   B
 C</div>
<p>A   B
 C<span>joined</span><span>together</span> <span>separated</span>end</p>
<p>€ € €     & < &amp;#x; &am</p>
<pre>€  €
   </pre><pre>

€</pre><textarea>€</textarea>
<svg viewBox="0 0 10 10"><linearGradient id=MyGradient></linearGradient></svg>
<span>John Smith]]></span>
<math><mtext><mglyph class="A  B"> A  
 B</mglyph><malignmark class="C  D"/></mtext></math>
<textarea rows=10 cols=45 name=text>  keep this value
</textarea>
<span class=word><span class=syllable><span class="letter vowel">i</span><span class="letter consonant">p</span></span><span class=syllable><span class="letter consonant onset">s</span><span class="letter vowel">u</span></span></span>

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4}: code

```
<!doctype html><p
    class="first second third"
    title="a quoted > value"
    data-lines="first
  second"
>Hello <b>world</b>!</p><pre
    class="first second third"
    title="a long attribute"
>first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input
    disabled
    data-name=first-second-third
><a href=x/>text</a>

```

## prints {"mode":"minify","printWidth":10,"tabWidth":8}: code

```
<!doctype html><p class="first second third" title="a quoted > value" data-lines="first
  second">Hello <b>world</b>!<pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name=first-second-third><a href=x/>text</a>
<div class=mY-ClAsS title='a "quote" €'>A<br></div>
<div><p>A<p>B</div>
<div style=display:inline>A</div><div style=display:inline>B</div>
<div style=white-space:pre-line>A
B</div><div style=white-space:pre-wrap>A   B
 C</div>
<p>A   B
 C<span>joined</span><span>together</span> <span>separated</span>end</p>
<p>€ € €     & < &amp;#x; &am</p>
<pre>€  €
   </pre><pre>

€</pre><textarea>€</textarea>
<svg viewBox="0 0 10 10"><linearGradient id=MyGradient></linearGradient></svg>
<span>John Smith]]></span>
<math><mtext><mglyph class="A  B"> A  
 B</mglyph><malignmark class="C  D"/></mtext></math>
<textarea rows=10 cols=45 name=text>  keep this value
</textarea>
<span class=word><span class=syllable><span class="letter vowel">i</span><span class="letter consonant">p</span></span><span class=syllable><span class="letter consonant onset">s</span><span class="letter vowel">u</span></span></span>

```

## parses: errors

```
warning[745,746]:absence-of-digits-in-numeric-character-reference warning[943,952]:cdata-in-html-content warning[970,979]:unexpected-end-tag
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"check":{"fixture":"preservesDom"}}: code

```
<!doctype html><p
    class="first second third"
    title="a quoted > value"
    data-lines="first
  second"
    >Hello <b>world</b>!</p
><pre
    class="first second third"
    title="a long attribute"
    >first
  second</pre><script
    data-name="first second third"
    >const text = `first
  second`;</script
><input
    disabled
    data-name="first-second-third"
/><a href="x/">text</a>
<div
    class="mY-ClAsS"
    title='a "quote" &euro;'
    >A<br /></div
>
<div><p>A</p><p>B</p></div>
<div style="display:inline">A</div><div
    style="display:inline"
    >B</div
>
<div style="white-space:pre-line">A
B</div><div style="white-space:pre-wrap"
    >A   B
 C</div
>
<p>A   B
 C<span>joined</span><span>together</span> <span>separated</span><!-- note -->end</p>
<p
    >€ € €     &amp; &lt; &amp;#x; &amp;am</p
>
<pre>
&euro;  &#x20AC;
  &nbsp;</pre><pre>
&#10;&euro;</pre><textarea
    >&euro;</textarea>
<svg viewBox="0 0 10 10"
    ><linearGradient
        id="MyGradient"
    ></linearGradient></svg
>
<span
    ><![CDATA[<sender>John Smith</sender>]]></span
>
<math><mtext><mglyph class="A  B"> A  
 B</mglyph><malignmark class="C  D" /></mtext></math>
<textarea
    rows="10"
    cols="45"
    name="text"
>
  keep this value
</textarea>
<span class="word"
    ><span class="syllable"
        ><span class="letter vowel"
            >i</span
        ><span class="letter consonant"
            >p</span
        ></span
    ><span class="syllable"
        ><span
            class="letter consonant onset"
            >s</span
        ><span class="letter vowel"
            >u</span
        ></span
    ></span
>

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"check":{"fixture":"preservesDom"}}: check

```
{"domPreserved":true}
```

## prints {"mode":"beautify","printWidth":120,"check":{"fixture":"preservesDom"}}: check

```
{"domPreserved":true}
```

## prints {"mode":"copy"}: code

```
<!doctype html><p class="first second third" title="a quoted > value" data-lines="first
  second">Hello <b>world</b>!</p><pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name=first-second-third><a href=x/>text</a>
<DIV CLASS="mY-ClAsS" TITLE = 'a "quote" &euro;'>A<BR></DIV>
<div><p>A</p><p>B</p></div>
<div style="display:inline">A</div><div style="display:inline">B</div>
<div style="white-space:pre-line">A
B</div><div style="white-space:pre-wrap">A   B
 C</div>
<p>A   B
 C<span>joined</span><span>together</span> <span>separated</span><!-- note -->end</p>
<p>&euro; &#8364; &#x20AC; &nbsp; &#x202F; &amp; &lt; &#x; &am</p>
<pre>
&euro;  &#x20AC;
  &nbsp;</pre><pre>&#10;&#10;&euro;</pre><textarea>&NewLine;&euro;</textarea>
<svg viewBox="0 0 10 10"><linearGradient id='MyGradient'></linearGradient></svg>
<span><![CDATA[<sender>John Smith</sender>]]></span>
<math><mtext><mglyph class="A  B"> A  
 B</mglyph><malignmark class="C  D" /></mtext></math>
<textarea rows="10" cols="45" name="text">
  keep this value
</textarea>
<span class="word"><span class="syllable"><span class="letter vowel">i</span><span class="letter consonant">p</span></span><span class="syllable"><span class="letter consonant onset">s</span><span class="letter vowel">u</span></span></span>

```

## prints {"mode":"beautify","printWidth":120,"check":{"fixture":"preservesDom"}}: code

```
<!doctype html><p
  class="first second third"
  title="a quoted > value"
  data-lines="first
  second"
  >Hello <b>world</b>!</p
><pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name="first-second-third" /><a href="x/">text</a>
<div class="mY-ClAsS" title='a "quote" &euro;'>A<br /></div>
<div><p>A</p><p>B</p></div>
<div style="display:inline">A</div><div style="display:inline">B</div>
<div style="white-space:pre-line">A
B</div><div style="white-space:pre-wrap">A   B
 C</div>
<p>A   B
 C<span>joined</span><span>together</span> <span>separated</span><!-- note -->end</p>
<p>€ € €     &amp; &lt; &amp;#x; &amp;am</p>
<pre>
&euro;  &#x20AC;
  &nbsp;</pre><pre>
&#10;&euro;</pre><textarea>&euro;</textarea>
<svg viewBox="0 0 10 10"><linearGradient id="MyGradient"></linearGradient></svg>
<span><![CDATA[<sender>John Smith</sender>]]></span>
<math><mtext><mglyph class="A  B"> A  
 B</mglyph><malignmark class="C  D" /></mtext></math>
<textarea rows="10" cols="45" name="text">
  keep this value
</textarea>
<span class="word"
  ><span class="syllable"><span class="letter vowel">i</span><span class="letter consonant">p</span></span
  ><span class="syllable"><span class="letter consonant onset">s</span><span class="letter vowel">u</span></span></span
>

```
