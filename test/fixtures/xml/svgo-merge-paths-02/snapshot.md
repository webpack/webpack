## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,61|53,54|61,62]" attr[63,67|69,73|68,69|73,74]" attr[75,81|83,87|82,83|87,88]" open[45,90|46,50|88,89]/ text[90,95] attr[101,102|104,113|103,104|113,114]" attr[115,119|121,125|120,121|125,126]" attr[127,133|135,139|134,135|139,140]" open[95,142|96,100|140,141]/ text[142,147] attr[153,154|156,163|155,156|163,164]" attr[165,169|171,175|170,171|175,176]" attr[177,183|185,189|184,185|189,190]" open[147,192|148,152|190,191]/ text[192,197] attr[203,204|206,215|205,206|215,216]" attr[217,221|223,227|222,223|227,228]" attr[229,235|237,241|236,237|241,242]" open[197,244|198,202|242,243]/ text[244,249] attr[255,256|258,267|257,258|267,268]" attr[269,273|275,279|274,275|279,280]" open[249,282|250,254|280,281]/ text[282,287] attr[293,294|296,305|295,296|305,306]" open[287,308|288,292|306,307]/ text[308,313] attr[319,320|322,331|321,322|331,332]" open[313,334|314,318|332,333]/ text[334,339] attr[345,346|348,355|347,348|355,356]" open[339,358|340,344|356,357]/ text[358,363] attr[369,370|372,379|371,372|379,380]" open[363,382|364,368|380,381]/ text[382,387] attr[393,394|396,405|395,396|405,406]" attr[407,411|413,417|412,413|417,418]" attr[419,425|427,431|426,427|431,432]" open[387,434|388,392|432,433]/ text[434,439] attr[445,446|448,457|447,448|457,458]" attr[459,463|465,469|464,465|469,470]" attr[471,477|479,483|478,479|483,484]" open[439,486|440,444|484,485]/ text[486,491] attr[497,498|500,507|499,500|507,508]" attr[509,513|515,519|514,515|519,520]" attr[521,527|529,533|528,529|533,534]" open[491,536|492,496|534,535]/ text[536,541] attr[547,548|550,557|549,550|557,558]" attr[559,563|565,569|564,565|569,570]" attr[571,577|579,583|578,579|583,584]" open[541,586|542,546|584,585]/ text[586,591] attr[597,598|600,609|599,600|609,610]" attr[611,615|617,621|616,617|621,622]" attr[623,629|631,635|630,631|635,636]" open[591,638|592,596|636,637]/ text[638,643] attr[649,650|652,667|651,652|667,668]" attr[669,673|675,678|674,675|678,679]" open[643,681|644,648|679,680]/ text[681,686] attr[692,693|695,712|694,695|712,713]" attr[714,718|720,723|719,720|723,724]" open[686,726|687,691|724,725]/ text[726,731] attr[737,738|740,755|739,740|755,756]" attr[757,761|763,767|762,763|767,768]" open[731,770|732,736|768,769]/ text[770,775] attr[781,782|784,818|783,784|818,819]" attr[820,824|826,830|825,826|830,831]" open[775,833|776,780|831,832]/ text[833,834] close[834,840|836,839] text[840,841] end=841
```

## parses: tree

```
Document[0,841]
  childNodes: Element[0,840] name="svg" name[1,4] content[40,834] startTag[0,40] endTag[834,840]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,90] name="path" selfClosing name[46,50] content[90,90] startTag[45,90]
      attributes[0]: Attribute[51,62] name="d" value="M 0,0 z" name[51,52] value[54,61]
      attributes[1]: Attribute[63,74] name="fill" value="#fff" name[63,67] value[69,73]
      attributes[2]: Attribute[75,88] name="stroke" value="#333" name[75,81] value[83,87]
    childNodes[2]: Text[90,95] value="\n    "
    childNodes[3]: Element[95,142] name="path" selfClosing name[96,100] content[142,142] startTag[95,142]
      attributes[0]: Attribute[101,114] name="d" value="M 10,10 z" name[101,102] value[104,113]
      attributes[1]: Attribute[115,126] name="fill" value="#fff" name[115,119] value[121,125]
      attributes[2]: Attribute[127,140] name="stroke" value="#333" name[127,133] value[135,139]
    childNodes[4]: Text[142,147] value="\n    "
    childNodes[5]: Element[147,192] name="path" selfClosing name[148,152] content[192,192] startTag[147,192]
      attributes[0]: Attribute[153,164] name="d" value="M 20,20" name[153,154] value[156,163]
      attributes[1]: Attribute[165,176] name="fill" value="#fff" name[165,169] value[171,175]
      attributes[2]: Attribute[177,190] name="stroke" value="#333" name[177,183] value[185,189]
    childNodes[6]: Text[192,197] value="\n    "
    childNodes[7]: Element[197,244] name="path" selfClosing name[198,202] content[244,244] startTag[197,244]
      attributes[0]: Attribute[203,216] name="d" value="M 30,30 z" name[203,204] value[206,215]
      attributes[1]: Attribute[217,228] name="fill" value="#fff" name[217,221] value[223,227]
      attributes[2]: Attribute[229,242] name="stroke" value="#333" name[229,235] value[237,241]
    childNodes[8]: Text[244,249] value="\n    "
    childNodes[9]: Element[249,282] name="path" selfClosing name[250,254] content[282,282] startTag[249,282]
      attributes[0]: Attribute[255,268] name="d" value="M 30,30 z" name[255,256] value[258,267]
      attributes[1]: Attribute[269,280] name="fill" value="#f00" name[269,273] value[275,279]
    childNodes[10]: Text[282,287] value="\n    "
    childNodes[11]: Element[287,308] name="path" selfClosing name[288,292] content[308,308] startTag[287,308]
      attributes: Attribute[293,306] name="d" value="M 40,40 z" name[293,294] value[296,305]
    childNodes[12]: Text[308,313] value="\n    "
    childNodes[13]: Element[313,334] name="path" selfClosing name[314,318] content[334,334] startTag[313,334]
      attributes: Attribute[319,332] name="d" value="m 50,50 z" name[319,320] value[322,331]
    childNodes[14]: Text[334,339] value="\n    "
    childNodes[15]: Element[339,358] name="path" selfClosing name[340,344] content[358,358] startTag[339,358]
      attributes: Attribute[345,356] name="d" value="M 40,40" name[345,346] value[348,355]
    childNodes[16]: Text[358,363] value="\n    "
    childNodes[17]: Element[363,382] name="path" selfClosing name[364,368] content[382,382] startTag[363,382]
      attributes: Attribute[369,380] name="d" value="m 50,50" name[369,370] value[372,379]
    childNodes[18]: Text[382,387] value="\n    "
    childNodes[19]: Element[387,434] name="path" selfClosing name[388,392] content[434,434] startTag[387,434]
      attributes[0]: Attribute[393,406] name="d" value="M 40,40 z" name[393,394] value[396,405]
      attributes[1]: Attribute[407,418] name="fill" value="#fff" name[407,411] value[413,417]
      attributes[2]: Attribute[419,432] name="stroke" value="#333" name[419,425] value[427,431]
    childNodes[20]: Text[434,439] value="\n    "
    childNodes[21]: Element[439,486] name="path" selfClosing name[440,444] content[486,486] startTag[439,486]
      attributes[0]: Attribute[445,458] name="d" value="m 50,50 z" name[445,446] value[448,457]
      attributes[1]: Attribute[459,470] name="fill" value="#fff" name[459,463] value[465,469]
      attributes[2]: Attribute[471,484] name="stroke" value="#333" name[471,477] value[479,483]
    childNodes[22]: Text[486,491] value="\n    "
    childNodes[23]: Element[491,536] name="path" selfClosing name[492,496] content[536,536] startTag[491,536]
      attributes[0]: Attribute[497,508] name="d" value="M 40,40" name[497,498] value[500,507]
      attributes[1]: Attribute[509,520] name="fill" value="#fff" name[509,513] value[515,519]
      attributes[2]: Attribute[521,534] name="stroke" value="#333" name[521,527] value[529,533]
    childNodes[24]: Text[536,541] value="\n    "
    childNodes[25]: Element[541,586] name="path" selfClosing name[542,546] content[586,586] startTag[541,586]
      attributes[0]: Attribute[547,558] name="d" value="m 50,50" name[547,548] value[550,557]
      attributes[1]: Attribute[559,570] name="fill" value="#fff" name[559,563] value[565,569]
      attributes[2]: Attribute[571,584] name="stroke" value="#333" name[571,577] value[579,583]
    childNodes[26]: Text[586,591] value="\n    "
    childNodes[27]: Element[591,638] name="path" selfClosing name[592,596] content[638,638] startTag[591,638]
      attributes[0]: Attribute[597,610] name="d" value="m 50,50 z" name[597,598] value[600,609]
      attributes[1]: Attribute[611,622] name="fill" value="#fff" name[611,615] value[617,621]
      attributes[2]: Attribute[623,636] name="stroke" value="#333" name[623,629] value[631,635]
    childNodes[28]: Text[638,643] value="\n    "
    childNodes[29]: Element[643,681] name="path" selfClosing name[644,648] content[681,681] startTag[643,681]
      attributes[0]: Attribute[649,668] name="d" value="M0 0v100h100V0z" name[649,650] value[652,667]
      attributes[1]: Attribute[669,679] name="fill" value="red" name[669,673] value[675,678]
    childNodes[30]: Text[681,686] value="\n    "
    childNodes[31]: Element[686,726] name="path" selfClosing name[687,691] content[726,726] startTag[686,726]
      attributes[0]: Attribute[692,713] name="d" value="M200 0v100h100V0z" name[692,693] value[695,712]
      attributes[1]: Attribute[714,724] name="fill" value="red" name[714,718] value[720,723]
    childNodes[32]: Text[726,731] value="\n    "
    childNodes[33]: Element[731,770] name="path" selfClosing name[732,736] content[770,770] startTag[731,770]
      attributes[0]: Attribute[737,756] name="d" value="M0 0v100h100V0z" name[737,738] value[740,755]
      attributes[1]: Attribute[757,768] name="fill" value="blue" name[757,761] value[763,767]
    childNodes[34]: Text[770,775] value="\n    "
    childNodes[35]: Element[775,833] name="path" selfClosing name[776,780] content[833,833] startTag[775,833]
      attributes[0]: Attribute[781,819] name="d" value="M200 0v100h100V0zM0 200h100v100H0z" name[781,782] value[784,818]
      attributes[1]: Attribute[820,831] name="fill" value="blue" name[820,824] value[826,830]
    childNodes[36]: Text[833,834] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 0,0 z" fill="#fff" stroke="#333"/>
    <path d="M 10,10 z" fill="#fff" stroke="#333"/>
    <path d="M 20,20" fill="#fff" stroke="#333"/>
    <path d="M 30,30 z" fill="#fff" stroke="#333"/>
    <path d="M 30,30 z" fill="#f00"/>
    <path d="M 40,40 z"/>
    <path d="m 50,50 z"/>
    <path d="M 40,40"/>
    <path d="m 50,50"/>
    <path d="M 40,40 z" fill="#fff" stroke="#333"/>
    <path d="m 50,50 z" fill="#fff" stroke="#333"/>
    <path d="M 40,40" fill="#fff" stroke="#333"/>
    <path d="m 50,50" fill="#fff" stroke="#333"/>
    <path d="m 50,50 z" fill="#fff" stroke="#333"/>
    <path d="M0 0v100h100V0z" fill="red"/>
    <path d="M200 0v100h100V0z" fill="red"/>
    <path d="M0 0v100h100V0z" fill="blue"/>
    <path d="M200 0v100h100V0zM0 200h100v100H0z" fill="blue"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0z" fill="#fff" stroke="#333"/><path d="M10 10z" fill="#fff" stroke="#333"/><path d="M20 20" fill="#fff" stroke="#333"/><path d="M30 30z" fill="#fff" stroke="#333"/><path d="M30 30" fill="red"/><path d="M40 40"/><path d="M50 50"/><path d="M40 40"/><path d="m50 50"/><path d="M40 40z" fill="#fff" stroke="#333"/><path d="m50 50z" fill="#fff" stroke="#333"/><path d="M40 40" fill="#fff" stroke="#333"/><path d="m50 50" fill="#fff" stroke="#333"/><path d="m50 50z" fill="#fff" stroke="#333"/><path d="M0 0v100h100V0" fill="red"/><path d="M200 0v100h100V0" fill="red"/><path d="M0 0v100h100V0" fill="blue"/><path d="M200 0v100h100V0M0 200h100v100H0" fill="blue"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 0,0 z" fill="#fff" stroke="#333"/>
    <path d="M 10,10 z" fill="#fff" stroke="#333"/>
    <path d="M 20,20" fill="#fff" stroke="#333"/>
    <path d="M 30,30 z" fill="#fff" stroke="#333"/>
    <path d="M 30,30 z" fill="#f00"/>
    <path d="M 40,40 z"/>
    <path d="m 50,50 z"/>
    <path d="M 40,40"/>
    <path d="m 50,50"/>
    <path d="M 40,40 z" fill="#fff" stroke="#333"/>
    <path d="m 50,50 z" fill="#fff" stroke="#333"/>
    <path d="M 40,40" fill="#fff" stroke="#333"/>
    <path d="m 50,50" fill="#fff" stroke="#333"/>
    <path d="m 50,50 z" fill="#fff" stroke="#333"/>
    <path d="M0 0v100h100V0z" fill="red"/>
    <path d="M200 0v100h100V0z" fill="red"/>
    <path d="M0 0v100h100V0z" fill="blue"/>
    <path d="M200 0v100h100V0zM0 200h100v100H0z" fill="blue"/>
</svg>

```
