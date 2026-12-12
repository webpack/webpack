## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,85] open[85,91|86,90] text[91,94] attr[110,112|114,118|113,114|118,119]" attr[120,137|139,149|138,139|149,150]" open[94,151|95,109] attr[157,163|165,166|164,165|166,167]" open[151,169|152,156|167,168]/ close[169,186|171,185] text[186,189] attr[205,207|209,212|208,209|212,213]" attr[214,231|233,248|232,233|248,249]" open[189,250|190,204] attr[256,262|264,265|263,264|265,266]" open[250,268|251,255|266,267]/ close[268,285|270,284] text[285,288] attr[304,306|308,317|307,308|317,318]" attr[319,329|331,336|330,331|336,337]" attr[338,355|357,365|356,357|365,366]" open[288,368|289,303|366,367]/ text[368,371] attr[380,382|384,388|383,384|388,389]" attr[390,395|397,398|396,397|398,399]" attr[400,406|408,409|407,408|409,410]" attr[411,427|429,448|428,429|448,449]" open[371,450|372,379] attr[456,461|463,464|462,463|464,465]" attr[466,472|474,475|473,474|475,476]" open[450,478|451,455|476,477]/ close[478,488|480,487] text[488,490] close[490,497|492,496] text[497,499] attr[505,510|512,513|511,512|513,514]" attr[515,521|523,524|522,523|524,525]" attr[526,535|537,537|536,537|537,538]" open[499,540|500,504|538,539]/ text[540,542] attr[548,553|555,556|554,555|556,557]" attr[558,564|566,567|565,566|567,568]" attr[569,578|580,603|579,580|603,604]" open[542,606|543,547|604,605]/ text[606,608] attr[614,619|621,622|620,621|622,623]" attr[624,630|632,633|631,632|633,634]" attr[635,644|646,663|645,646|663,664]" open[608,666|609,613|664,665]/ text[666,668] attr[674,679|681,682|680,681|682,683]" attr[684,690|692,693|691,692|693,694]" attr[695,704|706,736|705,706|736,737]" open[668,739|669,673|737,738]/ text[739,741] attr[747,752|754,755|753,754|755,756]" attr[757,763|765,766|764,765|766,767]" attr[768,777|779,787|778,779|787,788]" open[741,790|742,746|788,789]/ text[790,792] attr[795,804|806,818|805,806|818,819]" open[792,820|793,794] attr[835,840|842,843|841,842|843,844]" attr[845,851|853,854|852,853|854,855]" open[820,857|821,834|855,856]/ close[857,861|859,860] text[861,863] attr[878,883|885,886|884,885|886,887]" attr[888,894|896,897|895,896|897,898]" attr[899,908|910,918|909,910|918,919]" open[863,921|864,877|919,920]/ text[921,923] attr[929,934|936,937|935,936|937,938]" attr[939,945|947,948|946,947|948,949]" attr[950,959|961,975|960,961|975,976]" attr[977,981|983,992|982,983|992,993]" open[923,995|924,928|993,994]/ text[995,997] attr[1003,1008|1010,1011|1009,1010|1011,1012]" attr[1013,1019|1021,1022|1020,1021|1022,1023]" attr[1024,1028|1030,1045|1029,1030|1045,1046]" attr[1047,1053|1055,1065|1054,1055|1065,1066]" open[997,1068|998,1002|1066,1067]/ text[1068,1069] close[1069,1075|1071,1074] text[1075,1076] end=1076
```

## parses: tree

```
Document[0,1076]
  childNodes: Element[0,1075] name="svg" name[1,4] content[83,1069] startTag[0,83] endTag[1069,1075]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,85] value="\n\t"
    childNodes[1]: Element[85,497] name="defs" name[86,90] content[91,490] startTag[85,91] endTag[490,497]
      childNodes[0]: Text[91,94] value="\n\t\t"
      childNodes[1]: Element[94,186] name="linearGradient" name[95,109] content[151,169] startTag[94,151] endTag[169,186]
        attributes[0]: Attribute[110,119] name="id" value="base" name[110,112] value[114,118]
        attributes[1]: Attribute[120,150] name="gradientTransform" value="rotate(30)" name[120,137] value[139,149]
        childNodes: Element[151,169] name="stop" selfClosing name[152,156] content[169,169] startTag[151,169]
          attributes: Attribute[157,167] name="offset" value="0" name[157,163] value[165,166]
      childNodes[2]: Text[186,189] value="\n\t\t"
      childNodes[3]: Element[189,285] name="linearGradient" name[190,204] content[250,268] startTag[189,250] endTag[268,285]
        attributes[0]: Attribute[205,213] name="id" value="own" name[205,207] value[209,212]
        attributes[1]: Attribute[214,249] name="gradientTransform" value="translate(0, 0)" name[214,231] value[233,248]
        childNodes: Element[250,268] name="stop" selfClosing name[251,255] content[268,268] startTag[250,268]
          attributes: Attribute[256,266] name="offset" value="1" name[256,262] value[264,265]
      childNodes[4]: Text[285,288] value="\n\t\t"
      childNodes[5]: Element[288,368] name="linearGradient" selfClosing name[289,303] content[368,368] startTag[288,368]
        attributes[0]: Attribute[304,318] name="id" value="templated" name[304,306] value[308,317]
        attributes[1]: Attribute[319,337] name="xlink:href" value="#base" name[319,329] value[331,336]
        attributes[2]: Attribute[338,366] name="gradientTransform" value="scale(1)" name[338,355] value[357,365]
      childNodes[6]: Text[368,371] value="\n\t\t"
      childNodes[7]: Element[371,488] name="pattern" name[372,379] content[450,478] startTag[371,450] endTag[478,488]
        attributes[0]: Attribute[380,389] name="id" value="tile" name[380,382] value[384,388]
        attributes[1]: Attribute[390,399] name="width" value="1" name[390,395] value[397,398]
        attributes[2]: Attribute[400,410] name="height" value="1" name[400,406] value[408,409]
        attributes[3]: Attribute[411,449] name="patternTransform" value="matrix(1 0 0 1 0 0)" name[411,427] value[429,448]
        childNodes: Element[450,478] name="rect" selfClosing name[451,455] content[478,478] startTag[450,478]
          attributes[0]: Attribute[456,465] name="width" value="1" name[456,461] value[463,464]
          attributes[1]: Attribute[466,476] name="height" value="1" name[466,472] value[474,475]
      childNodes[8]: Text[488,490] value="\n\t"
    childNodes[2]: Text[497,499] value="\n\t"
    childNodes[3]: Element[499,540] name="rect" selfClosing name[500,504] content[540,540] startTag[499,540]
      attributes[0]: Attribute[505,514] name="width" value="1" name[505,510] value[512,513]
      attributes[1]: Attribute[515,525] name="height" value="1" name[515,521] value[523,524]
      attributes[2]: Attribute[526,538] name="transform" name[526,535] value[537,537]
    childNodes[4]: Text[540,542] value="\n\t"
    childNodes[5]: Element[542,606] name="rect" selfClosing name[543,547] content[606,606] startTag[542,606]
      attributes[0]: Attribute[548,557] name="width" value="2" name[548,553] value[555,556]
      attributes[1]: Attribute[558,568] name="height" value="1" name[558,564] value[566,567]
      attributes[2]: Attribute[569,604] name="transform" value="translate(0) scale(1 1)" name[569,578] value[580,603]
    childNodes[6]: Text[606,608] value="\n\t"
    childNodes[7]: Element[608,666] name="rect" selfClosing name[609,613] content[666,666] startTag[608,666]
      attributes[0]: Attribute[614,623] name="width" value="3" name[614,619] value[621,622]
      attributes[1]: Attribute[624,634] name="height" value="1" name[624,630] value[632,633]
      attributes[2]: Attribute[635,664] name="transform" value="rotate(0 100 100)" name[635,644] value[646,663]
    childNodes[8]: Text[666,668] value="\n\t"
    childNodes[9]: Element[668,739] name="rect" selfClosing name[669,673] content[739,739] startTag[668,739]
      attributes[0]: Attribute[674,683] name="width" value="4" name[674,679] value[681,682]
      attributes[1]: Attribute[684,694] name="height" value="1" name[684,690] value[692,693]
      attributes[2]: Attribute[695,737] name="transform" value="rotate(0 100 100) translate(5)" name[695,704] value[706,736]
    childNodes[10]: Text[739,741] value="\n\t"
    childNodes[11]: Element[741,790] name="rect" selfClosing name[742,746] content[790,790] startTag[741,790]
      attributes[0]: Attribute[747,756] name="width" value="5" name[747,752] value[754,755]
      attributes[1]: Attribute[757,767] name="height" value="1" name[757,763] value[765,766]
      attributes[2]: Attribute[768,788] name="transform" value="skewX(0)" name[768,777] value[779,787]
    childNodes[12]: Text[790,792] value="\n\t"
    childNodes[13]: Element[792,861] name="g" name[793,794] content[820,857] startTag[792,820] endTag[857,861]
      attributes: Attribute[795,819] name="transform" value="translate(0)" name[795,804] value[806,818]
      childNodes: Element[820,857] name="foreignObject" selfClosing name[821,834] content[857,857] startTag[820,857]
        attributes[0]: Attribute[835,844] name="width" value="1" name[835,840] value[842,843]
        attributes[1]: Attribute[845,855] name="height" value="1" name[845,851] value[853,854]
    childNodes[14]: Text[861,863] value="\n\t"
    childNodes[15]: Element[863,921] name="foreignObject" selfClosing name[864,877] content[921,921] startTag[863,921]
      attributes[0]: Attribute[878,887] name="width" value="2" name[878,883] value[885,886]
      attributes[1]: Attribute[888,898] name="height" value="1" name[888,894] value[896,897]
      attributes[2]: Attribute[899,919] name="transform" value="scale(1)" name[899,908] value[910,918]
    childNodes[16]: Text[921,923] value="\n\t"
    childNodes[17]: Element[923,995] name="rect" selfClosing name[924,928] content[995,995] startTag[923,995]
      attributes[0]: Attribute[929,938] name="width" value="6" name[929,934] value[936,937]
      attributes[1]: Attribute[939,949] name="height" value="1" name[939,945] value[947,948]
      attributes[2]: Attribute[950,976] name="transform" value="translate(1 0)" name[950,959] value[961,975]
      attributes[3]: Attribute[977,993] name="fill" value="url(#own)" name[977,981] value[983,992]
    childNodes[18]: Text[995,997] value="\n\t"
    childNodes[19]: Element[997,1068] name="rect" selfClosing name[998,1002] content[1068,1068] startTag[997,1068]
      attributes[0]: Attribute[1003,1012] name="width" value="7" name[1003,1008] value[1010,1011]
      attributes[1]: Attribute[1013,1023] name="height" value="1" name[1013,1019] value[1021,1022]
      attributes[2]: Attribute[1024,1046] name="fill" value="url(#templated)" name[1024,1028] value[1030,1045]
      attributes[3]: Attribute[1047,1066] name="stroke" value="url(#tile)" name[1047,1053] value[1055,1065]
    childNodes[20]: Text[1068,1069] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
	<defs>
		<linearGradient id="base" gradientTransform="rotate(30)"><stop offset="0"/></linearGradient>
		<linearGradient id="own" gradientTransform="translate(0, 0)"><stop offset="1"/></linearGradient>
		<linearGradient id="templated" xlink:href="#base" gradientTransform="scale(1)"/>
		<pattern id="tile" width="1" height="1" patternTransform="matrix(1 0 0 1 0 0)"><rect width="1" height="1"/></pattern>
	</defs>
	<rect width="1" height="1" transform=""/>
	<rect width="2" height="1" transform="translate(0) scale(1 1)"/>
	<rect width="3" height="1" transform="rotate(0 100 100)"/>
	<rect width="4" height="1" transform="rotate(0 100 100) translate(5)"/>
	<rect width="5" height="1" transform="skewX(0)"/>
	<g transform="translate(0)"><foreignObject width="1" height="1"/></g>
	<foreignObject width="2" height="1" transform="scale(1)"/>
	<rect width="6" height="1" transform="translate(1 0)" fill="url(#own)"/>
	<rect width="7" height="1" fill="url(#templated)" stroke="url(#tile)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="base" gradientTransform="rotate(30)"><stop offset="0"/></linearGradient><linearGradient id="templated" xlink:href="#base" gradientTransform="scale(1)"/><pattern id="tile" width="1" height="1"><rect width="1" height="1"/></pattern><rect width="1" height="1"/><rect width="2" height="1"/><rect width="3" height="1"/><rect width="4" height="1" transform="translate(5)"/><rect width="5" height="1"/><g transform="translate(0)"><foreignObject width="1" height="1"/></g><foreignObject width="2" height="1" transform="scale(1)"/><rect width="6" height="1" transform="translate(1)"/><rect width="7" height="1" fill="url(#templated)" stroke="url(#tile)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<defs>
		<linearGradient id="base" gradientTransform="rotate(30)"><stop offset="0"/></linearGradient>
		<linearGradient id="own" gradientTransform="translate(0, 0)"><stop offset="1"/></linearGradient>
		<linearGradient id="templated" xlink:href="#base" gradientTransform="scale(1)"/>
		<pattern id="tile" width="1" height="1" patternTransform="matrix(1 0 0 1 0 0)"><rect width="1" height="1"/></pattern>
	</defs>
	<rect width="1" height="1" transform=""/>
	<rect width="2" height="1" transform="translate(0) scale(1 1)"/>
	<rect width="3" height="1" transform="rotate(0 100 100)"/>
	<rect width="4" height="1" transform="rotate(0 100 100) translate(5)"/>
	<rect width="5" height="1" transform="skewX(0)"/>
	<g transform="translate(0)"><foreignObject width="1" height="1"/></g>
	<foreignObject width="2" height="1" transform="scale(1)"/>
	<rect width="6" height="1" transform="translate(1 0)" fill="url(#own)"/>
	<rect width="7" height="1" fill="url(#templated)" stroke="url(#tile)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<defs>
		<linearGradient id="base" gradientTransform="rotate(30)"><stop offset="0"/></linearGradient>
		<linearGradient id="own" gradientTransform="translate(0, 0)"><stop offset="1"/></linearGradient>
		<linearGradient id="templated" xlink:href="#base" gradientTransform="scale(1)"/>
		<pattern id="tile" width="1" height="1" patternTransform="matrix(1 0 0 1 0 0)"><rect width="1" height="1"/></pattern>
	</defs>
	<rect width="1" height="1" transform=""/>
	<rect width="2" height="1" transform="translate(0) scale(1 1)"/>
	<rect width="3" height="1" transform="rotate(0 100 100)"/>
	<rect width="4" height="1" transform="rotate(0 100 100) translate(5)"/>
	<rect width="5" height="1" transform="skewX(0)"/>
	<g transform="translate(0)"><foreignObject width="1" height="1"/></g>
	<foreignObject width="2" height="1" transform="scale(1)"/>
	<rect width="6" height="1" transform="translate(1 0)" fill="url(#own)"/>
	<rect width="7" height="1" fill="url(#templated)" stroke="url(#tile)"/>
</svg>

```
