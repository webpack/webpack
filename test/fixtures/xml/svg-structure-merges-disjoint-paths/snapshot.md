## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[47,48|50,65|49,50|65,66]" attr[67,71|73,76|72,73|76,77]" open[41,79|42,46|77,78]/ text[79,80] attr[86,87|89,106|88,89|106,107]" attr[108,112|114,117|113,114|117,118]" open[80,120|81,85|118,119]/ text[120,121] attr[127,128|130,147|129,130|147,148]" attr[149,153|155,158|154,155|158,159]" open[121,161|122,126|159,160]/ text[161,162] attr[168,169|171,177|170,171|177,178]" attr[179,183|185,188|184,185|188,189]" open[162,191|163,167|189,190]/ text[191,192] attr[198,199|201,216|200,201|216,217]" attr[218,222|224,228|223,224|228,229]" open[192,231|193,197|229,230]/ text[231,232] attr[238,239|241,254|240,241|254,255]" attr[256,260|262,266|261,262|266,267]" open[232,269|233,237|267,268]/ text[269,270] attr[276,277|279,287|278,279|287,288]" attr[289,295|297,300|296,297|300,301]" attr[302,314|316,317|315,316|317,318]" attr[319,336|338,339|337,338|339,340]" open[270,342|271,275|340,341]/ text[342,343] attr[349,350|352,362|351,352|362,363]" attr[364,370|372,375|371,372|375,376]" attr[377,389|391,392|390,391|392,393]" attr[394,411|413,414|412,413|414,415]" open[343,417|344,348|415,416]/ text[417,418] attr[424,425|427,435|426,427|435,436]" attr[437,443|445,449|444,445|449,450]" open[418,452|419,423|450,451]/ text[452,453] attr[459,460|462,472|461,462|472,473]" attr[474,480|482,486|481,482|486,487]" open[453,489|454,458|487,488]/ text[489,490] attr[496,497|499,507|498,499|507,508]" attr[509,513|515,522|514,515|522,523]" open[490,525|491,495|523,524]/ text[525,526] attr[532,533|535,545|534,535|545,546]" attr[547,551|553,560|552,553|560,561]" open[526,563|527,531|561,562]/ text[563,564] attr[570,571|573,581|572,573|581,582]" attr[583,588|590,598|589,590|598,599]" open[564,601|565,569|599,600]/ text[601,602] attr[608,609|611,619|610,611|619,620]" attr[621,631|633,640|632,633|640,641]" open[602,643|603,607|641,642]/ text[643,644] attr[650,651|653,661|652,653|661,662]" attr[663,679|681,682|680,681|682,683]" open[644,685|645,649|683,684]/ text[685,686] open[686,689|687,688] attr[695,696|698,707|697,698|707,708]" attr[709,711|713,714|712,713|714,715]" open[689,717|690,694|715,716]/ attr[723,724|726,737|725,726|737,738]" open[717,740|718,722|738,739]/ close[740,744|742,743] text[744,745] attr[751,752|754,763|753,754|763,764]" open[745,766|746,750|764,765]/ text[766,767] attr[773,774|776,777|775,776|777,778]" open[767,780|768,772|778,779]/ text[780,781] attr[787,788|790,799|789,790|799,800]" attr[801,807|809,812|808,809|812,813]" attr[814,826|828,831|827,828|831,832]" open[781,834|782,786|832,833]/ text[834,835] open[835,842|836,840|840,841]/ text[842,843] close[843,849|845,848] text[849,850] end=850
```

## parses: tree

```
Document[0,850]
  childNodes: Element[0,849] name="svg" name[1,4] content[40,843] startTag[0,40] endTag[843,849]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,79] name="path" selfClosing name[42,46] content[79,79] startTag[41,79]
      attributes[0]: Attribute[47,66] name="d" value="M0 0v100h100V0z" name[47,48] value[50,65]
      attributes[1]: Attribute[67,77] name="fill" value="red" name[67,71] value[73,76]
    childNodes[2]: Text[79,80] value="\n"
    childNodes[3]: Element[80,120] name="path" selfClosing name[81,85] content[120,120] startTag[80,120]
      attributes[0]: Attribute[86,107] name="d" value="M200 0v100h100V0z" name[86,87] value[89,106]
      attributes[1]: Attribute[108,118] name="fill" value="red" name[108,112] value[114,117]
    childNodes[4]: Text[120,121] value="\n"
    childNodes[5]: Element[121,161] name="path" selfClosing name[122,126] content[161,161] startTag[121,161]
      attributes[0]: Attribute[127,148] name="d" value="m400 0 0 10 10 0z" name[127,128] value[130,147]
      attributes[1]: Attribute[149,159] name="fill" value="red" name[149,153] value[155,158]
    childNodes[6]: Text[161,162] value="\n"
    childNodes[7]: Element[162,191] name="path" selfClosing name[163,167] content[191,191] startTag[162,191]
      attributes[0]: Attribute[168,178] name="d" value="m600 0" name[168,169] value[171,177]
      attributes[1]: Attribute[179,189] name="fill" value="red" name[179,183] value[185,188]
    childNodes[8]: Text[191,192] value="\n"
    childNodes[9]: Element[192,231] name="path" selfClosing name[193,197] content[231,231] startTag[192,231]
      attributes[0]: Attribute[198,217] name="d" value="M0 0v100h100V0z" name[198,199] value[201,216]
      attributes[1]: Attribute[218,229] name="fill" value="blue" name[218,222] value[224,228]
    childNodes[10]: Text[231,232] value="\n"
    childNodes[11]: Element[232,269] name="path" selfClosing name[233,237] content[269,269] startTag[232,269]
      attributes[0]: Attribute[238,255] name="d" value="M50 50h10v10z" name[238,239] value[241,254]
      attributes[1]: Attribute[256,267] name="fill" value="blue" name[256,260] value[262,266]
    childNodes[12]: Text[269,270] value="\n"
    childNodes[13]: Element[270,342] name="path" selfClosing name[271,275] content[342,342] startTag[270,342]
      attributes[0]: Attribute[276,288] name="d" value="M0 300h5" name[276,277] value[279,287]
      attributes[1]: Attribute[289,301] name="stroke" value="red" name[289,295] value[297,300]
      attributes[2]: Attribute[302,318] name="stroke-width" value="2" name[302,314] value[316,317]
      attributes[3]: Attribute[319,340] name="stroke-miterlimit" value="1" name[319,336] value[338,339]
    childNodes[14]: Text[342,343] value="\n"
    childNodes[15]: Element[343,417] name="path" selfClosing name[344,348] content[417,417] startTag[343,417]
      attributes[0]: Attribute[349,363] name="d" value="M100 300h5" name[349,350] value[352,362]
      attributes[1]: Attribute[364,376] name="stroke" value="red" name[364,370] value[372,375]
      attributes[2]: Attribute[377,393] name="stroke-width" value="2" name[377,389] value[391,392]
      attributes[3]: Attribute[394,415] name="stroke-miterlimit" value="1" name[394,411] value[413,414]
    childNodes[16]: Text[417,418] value="\n"
    childNodes[17]: Element[418,452] name="path" selfClosing name[419,423] content[452,452] startTag[418,452]
      attributes[0]: Attribute[424,436] name="d" value="M0 500h5" name[424,425] value[427,435]
      attributes[1]: Attribute[437,450] name="stroke" value="none" name[437,443] value[445,449]
    childNodes[18]: Text[452,453] value="\n"
    childNodes[19]: Element[453,489] name="path" selfClosing name[454,458] content[489,489] startTag[453,489]
      attributes[0]: Attribute[459,473] name="d" value="M100 500h5" name[459,460] value[462,472]
      attributes[1]: Attribute[474,487] name="stroke" value="none" name[474,480] value[482,486]
    childNodes[20]: Text[489,490] value="\n"
    childNodes[21]: Element[490,525] name="path" selfClosing name[491,495] content[525,525] startTag[490,525]
      attributes[0]: Attribute[496,508] name="d" value="M0 600h5" name[496,497] value[499,507]
      attributes[1]: Attribute[509,523] name="fill" value="url(#g)" name[509,513] value[515,522]
    childNodes[22]: Text[525,526] value="\n"
    childNodes[23]: Element[526,563] name="path" selfClosing name[527,531] content[563,563] startTag[526,563]
      attributes[0]: Attribute[532,546] name="d" value="M100 600h5" name[532,533] value[535,545]
      attributes[1]: Attribute[547,561] name="fill" value="url(#g)" name[547,551] value[553,560]
    childNodes[24]: Text[563,564] value="\n"
    childNodes[25]: Element[564,601] name="path" selfClosing name[565,569] content[601,601] startTag[564,601]
      attributes[0]: Attribute[570,582] name="d" value="M0 700h5" name[570,571] value[573,581]
      attributes[1]: Attribute[583,599] name="style" value="fill:red" name[583,588] value[590,598]
    childNodes[26]: Text[601,602] value="\n"
    childNodes[27]: Element[602,643] name="path" selfClosing name[603,607] content[643,643] startTag[602,643]
      attributes[0]: Attribute[608,620] name="d" value="M0 800h5" name[608,609] value[611,619]
      attributes[1]: Attribute[621,641] name="marker-end" value="url(#m)" name[621,631] value[633,640]
    childNodes[28]: Text[643,644] value="\n"
    childNodes[29]: Element[644,685] name="path" selfClosing name[645,649] content[685,685] startTag[644,685]
      attributes[0]: Attribute[650,662] name="d" value="M0 900h5" name[650,651] value[653,661]
      attributes[1]: Attribute[663,683] name="stroke-dasharray" value="1" name[663,679] value[681,682]
    childNodes[30]: Text[685,686] value="\n"
    childNodes[31]: Element[686,744] name="g" name[687,688] content[689,740] startTag[686,689] endTag[740,744]
      childNodes[0]: Element[689,717] name="path" selfClosing name[690,694] content[717,717] startTag[689,717]
        attributes[0]: Attribute[695,708] name="d" value="M0 1100h5" name[695,696] value[698,707]
        attributes[1]: Attribute[709,715] name="id" value="a" name[709,711] value[713,714]
      childNodes[1]: Element[717,740] name="path" selfClosing name[718,722] content[740,740] startTag[717,740]
        attributes: Attribute[723,738] name="d" value="M100 1100h5" name[723,724] value[726,737]
    childNodes[32]: Text[744,745] value="\n"
    childNodes[33]: Element[745,766] name="path" selfClosing name[746,750] content[766,766] startTag[745,766]
      attributes: Attribute[751,764] name="d" value="M0 1200 x" name[751,752] value[754,763]
    childNodes[34]: Text[766,767] value="\n"
    childNodes[35]: Element[767,780] name="path" selfClosing name[768,772] content[780,780] startTag[767,780]
      attributes: Attribute[773,778] name="d" value="m" name[773,774] value[776,777]
    childNodes[36]: Text[780,781] value="\n"
    childNodes[37]: Element[781,834] name="path" selfClosing name[782,786] content[834,834] startTag[781,834]
      attributes[0]: Attribute[787,800] name="d" value="M0 1300h5" name[787,788] value[790,799]
      attributes[1]: Attribute[801,813] name="stroke" value="red" name[801,807] value[809,812]
      attributes[2]: Attribute[814,832] name="stroke-width" value="1em" name[814,826] value[828,831]
    childNodes[38]: Text[834,835] value="\n"
    childNodes[39]: Element[835,842] name="path" selfClosing name[836,840] content[842,842] startTag[835,842]
    childNodes[40]: Text[842,843] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M0 0v100h100V0z" fill="red"/>
<path d="M200 0v100h100V0z" fill="red"/>
<path d="m400 0 0 10 10 0z" fill="red"/>
<path d="m600 0" fill="red"/>
<path d="M0 0v100h100V0z" fill="blue"/>
<path d="M50 50h10v10z" fill="blue"/>
<path d="M0 300h5" stroke="red" stroke-width="2" stroke-miterlimit="1"/>
<path d="M100 300h5" stroke="red" stroke-width="2" stroke-miterlimit="1"/>
<path d="M0 500h5" stroke="none"/>
<path d="M100 500h5" stroke="none"/>
<path d="M0 600h5" fill="url(#g)"/>
<path d="M100 600h5" fill="url(#g)"/>
<path d="M0 700h5" style="fill:red"/>
<path d="M0 800h5" marker-end="url(#m)"/>
<path d="M0 900h5" stroke-dasharray="1"/>
<g><path d="M0 1100h5" id="a"/><path d="M100 1100h5"/></g>
<path d="M0 1200 x"/>
<path d="m"/>
<path d="M0 1300h5" stroke="red" stroke-width="1em"/>
<path/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"mergeDisjointSvgPaths":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0v100h100V0zM200 0v100h100V0zM400 0l 0 10 10 0zM600 0" fill="red"/><path d="M0 0v100h100V0z" fill="blue"/><path d="M50 50h10v10z" fill="blue"/><path d="M0 300h5M100 300h5" stroke="red" stroke-width="2" stroke-miterlimit="1"/><path d="M0 500h5M100 500h5" stroke="none"/><path d="M0 600h5" fill="url(#g)"/><path d="M100 600h5" fill="url(#g)"/><path d="M0 700h5" style="fill:red"/><path d="M0 800h5" marker-end="url(#m)"/><path d="M0 900h5" stroke-dasharray="1"/><g><path d="M0 1100h5" id="a"/><path d="M100 1100h5"/></g><path d="M0 1200 x"/><path d="m"/><path d="M0 1300h5" stroke="red" stroke-width="1em"/><path/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"mergeDisjointSvgPaths":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0v100h100V0M200 0v100h100V0M400 0v10h10M600 0" fill="red"/><path d="M0 0v100h100V0" fill="blue"/><path d="M50 50h10v10" fill="blue"/><path d="M0 300h5m95 0h5" stroke="red" stroke-width="2" stroke-miterlimit="1"/><path d="M100 500" stroke="none"/><path d="M0 600h5" fill="url(#g)"/><path d="M100 600h5" fill="url(#g)"/><path d="M0 700h5" style="fill:red"/><path d="M0 800h5" marker-end="url(#m)"/><path d="M0 900" stroke-dasharray="1"/><g><path d="M0 1100h5" id="a"/><path d="M100 1100"/></g><path d="M0 1200 x"/><path d="m"/><path d="M0 1300h5" stroke="red" stroke-width="1em"/><path/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M0 0v100h100V0z" fill="red"/>
<path d="M200 0v100h100V0z" fill="red"/>
<path d="m400 0 0 10 10 0z" fill="red"/>
<path d="m600 0" fill="red"/>
<path d="M0 0v100h100V0z" fill="blue"/>
<path d="M50 50h10v10z" fill="blue"/>
<path d="M0 300h5" stroke="red" stroke-width="2" stroke-miterlimit="1"/>
<path d="M100 300h5" stroke="red" stroke-width="2" stroke-miterlimit="1"/>
<path d="M0 500h5" stroke="none"/>
<path d="M100 500h5" stroke="none"/>
<path d="M0 600h5" fill="url(#g)"/>
<path d="M100 600h5" fill="url(#g)"/>
<path d="M0 700h5" style="fill:red"/>
<path d="M0 800h5" marker-end="url(#m)"/>
<path d="M0 900h5" stroke-dasharray="1"/>
<g><path d="M0 1100h5" id="a"/><path d="M100 1100h5"/></g>
<path d="M0 1200 x"/>
<path d="m"/>
<path d="M0 1300h5" stroke="red" stroke-width="1em"/>
<path/>
</svg>

```
