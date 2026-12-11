## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,53|55,62|54,55|62,63]" open[41,64|42,43] attr[70,79|81,89|80,81|89,90]" attr[91,92|94,100|93,94|100,101]" open[64,103|65,69|101,102]/ attr[109,118|120,128|119,120|128,129]" attr[130,131|133,139|132,133|139,140]" open[103,142|104,108|140,141]/ close[142,146|144,145] text[146,147] open[147,150|148,149] attr[156,165|167,175|166,167|175,176]" attr[177,178|180,186|179,180|186,187]" open[150,189|151,155|187,188]/ attr[194,203|205,213|204,205|213,214]" open[189,216|190,193|214,215]/ close[216,220|218,219] text[220,221] open[221,224|222,223] attr[230,239|241,249|240,241|249,250]" attr[251,252|254,260|253,254|260,261]" open[224,263|225,229|261,262]/ attr[269,278|280,288|279,280|288,289]" attr[290,306|308,311|307,308|311,312]" attr[313,314|316,322|315,316|322,323]" open[263,325|264,268|323,324]/ close[325,329|327,328] text[329,330] open[330,333|331,332] attr[339,348|350,358|349,350|358,359]" attr[360,361|363,369|362,363|369,370]" open[333,372|334,338|370,371]/ attr[378,387|389,397|388,389|397,398]" attr[399,412|414,422|413,414|422,423]" attr[424,425|427,433|426,427|433,434]" open[372,436|373,377|434,435]/ close[436,440|438,439] text[440,441] open[441,444|442,443] attr[450,459|461,469|460,461|469,470]" attr[471,472|474,480|473,474|480,481]" open[444,483|445,449|481,482]/ attr[489,498|500,508|499,500|508,509]" attr[510,511|513,519|512,513|519,520]" open[483,522|484,488|520,521]/ close[522,526|524,525] text[526,527] open[527,530|528,529] attr[536,537|539,545|538,539|545,546]" open[530,548|531,535|546,547]/ attr[554,563|565,573|564,565|573,574]" attr[575,576|578,584|577,578|584,585]" open[548,587|549,553|585,586]/ close[587,591|589,590] text[591,592] attr[595,604|606,616|605,606|616,617]" open[592,618|593,594] attr[624,633|635,643|634,635|643,644]" attr[645,646|648,654|647,648|654,655]" open[618,657|619,623|655,656]/ attr[663,672|674,682|673,674|682,683]" attr[684,685|687,693|686,687|693,694]" open[657,696|658,662|694,695]/ close[696,700|698,699] text[700,701] attr[704,713|715,724|714,715|724,725]" open[701,726|702,703] attr[732,741|743,751|742,743|751,752]" attr[753,754|756,762|755,756|762,763]" open[726,765|727,731|763,764]/ attr[771,780|782,790|781,782|790,791]" attr[792,793|795,801|794,795|801,802]" open[765,804|766,770|802,803]/ close[804,808|806,807] text[808,809] close[809,815|811,814] text[815,816] end=816
```

## parses: tree

```
Document[0,816]
  childNodes: Element[0,815] name="svg" name[1,4] content[40,809] startTag[0,40] endTag[809,815]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,146] name="g" name[42,43] content[64,142] startTag[41,64] endTag[142,146]
      attributes: Attribute[44,63] name="clip-path" value="url(#c)" name[44,53] value[55,62]
      childNodes[0]: Element[64,103] name="path" selfClosing name[65,69] content[103,103] startTag[64,103]
        attributes[0]: Attribute[70,90] name="transform" value="scale(2)" name[70,79] value[81,89]
        attributes[1]: Attribute[91,101] name="d" value="M0 0h1" name[91,92] value[94,100]
      childNodes[1]: Element[103,142] name="path" selfClosing name[104,108] content[142,142] startTag[103,142]
        attributes[0]: Attribute[109,129] name="transform" value="scale(2)" name[109,118] value[120,128]
        attributes[1]: Attribute[130,140] name="d" value="M0 0h2" name[130,131] value[133,139]
    childNodes[2]: Text[146,147] value="\n"
    childNodes[3]: Element[147,220] name="g" name[148,149] content[150,216] startTag[147,150] endTag[216,220]
      childNodes[0]: Element[150,189] name="path" selfClosing name[151,155] content[189,189] startTag[150,189]
        attributes[0]: Attribute[156,176] name="transform" value="scale(2)" name[156,165] value[167,175]
        attributes[1]: Attribute[177,187] name="d" value="M0 0h1" name[177,178] value[180,186]
      childNodes[1]: Element[189,216] name="svg" selfClosing name[190,193] content[216,216] startTag[189,216]
        attributes: Attribute[194,214] name="transform" value="scale(2)" name[194,203] value[205,213]
    childNodes[4]: Text[220,221] value="\n"
    childNodes[5]: Element[221,329] name="g" name[222,223] content[224,325] startTag[221,224] endTag[325,329]
      childNodes[0]: Element[224,263] name="path" selfClosing name[225,229] content[263,263] startTag[224,263]
        attributes[0]: Attribute[230,250] name="transform" value="scale(2)" name[230,239] value[241,249]
        attributes[1]: Attribute[251,261] name="d" value="M0 0h1" name[251,252] value[254,260]
      childNodes[1]: Element[263,325] name="path" selfClosing name[264,268] content[325,325] startTag[263,325]
        attributes[0]: Attribute[269,289] name="transform" value="scale(2)" name[269,278] value[280,288]
        attributes[1]: Attribute[290,312] name="transform-origin" value="1 1" name[290,306] value[308,311]
        attributes[2]: Attribute[313,323] name="d" value="M0 0h2" name[313,314] value[316,322]
    childNodes[6]: Text[329,330] value="\n"
    childNodes[7]: Element[330,440] name="g" name[331,332] content[333,436] startTag[330,333] endTag[436,440]
      childNodes[0]: Element[333,372] name="path" selfClosing name[334,338] content[372,372] startTag[333,372]
        attributes[0]: Attribute[339,359] name="transform" value="scale(2)" name[339,348] value[350,358]
        attributes[1]: Attribute[360,370] name="d" value="M0 0h1" name[360,361] value[363,369]
      childNodes[1]: Element[372,436] name="path" selfClosing name[373,377] content[436,436] startTag[372,436]
        attributes[0]: Attribute[378,398] name="transform" value="scale(2)" name[378,387] value[389,397]
        attributes[1]: Attribute[399,423] name="transform-box" value="view-box" name[399,412] value[414,422]
        attributes[2]: Attribute[424,434] name="d" value="M0 0h2" name[424,425] value[427,433]
    childNodes[8]: Text[440,441] value="\n"
    childNodes[9]: Element[441,526] name="g" name[442,443] content[444,522] startTag[441,444] endTag[522,526]
      childNodes[0]: Element[444,483] name="path" selfClosing name[445,449] content[483,483] startTag[444,483]
        attributes[0]: Attribute[450,470] name="transform" value="scale(2)" name[450,459] value[461,469]
        attributes[1]: Attribute[471,481] name="d" value="M0 0h1" name[471,472] value[474,480]
      childNodes[1]: Element[483,522] name="path" selfClosing name[484,488] content[522,522] startTag[483,522]
        attributes[0]: Attribute[489,509] name="transform" value="scale(3)" name[489,498] value[500,508]
        attributes[1]: Attribute[510,520] name="d" value="M0 0h2" name[510,511] value[513,519]
    childNodes[10]: Text[526,527] value="\n"
    childNodes[11]: Element[527,591] name="g" name[528,529] content[530,587] startTag[527,530] endTag[587,591]
      childNodes[0]: Element[530,548] name="path" selfClosing name[531,535] content[548,548] startTag[530,548]
        attributes: Attribute[536,546] name="d" value="M0 0h1" name[536,537] value[539,545]
      childNodes[1]: Element[548,587] name="path" selfClosing name[549,553] content[587,587] startTag[548,587]
        attributes[0]: Attribute[554,574] name="transform" value="scale(2)" name[554,563] value[565,573]
        attributes[1]: Attribute[575,585] name="d" value="M0 0h2" name[575,576] value[578,584]
    childNodes[12]: Text[591,592] value="\n"
    childNodes[13]: Element[592,700] name="g" name[593,594] content[618,696] startTag[592,618] endTag[696,700]
      attributes: Attribute[595,617] name="transform" value="rotate(45)" name[595,604] value[606,616]
      childNodes[0]: Element[618,657] name="path" selfClosing name[619,623] content[657,657] startTag[618,657]
        attributes[0]: Attribute[624,644] name="transform" value="bogus(2)" name[624,633] value[635,643]
        attributes[1]: Attribute[645,655] name="d" value="M0 0h1" name[645,646] value[648,654]
      childNodes[1]: Element[657,696] name="path" selfClosing name[658,662] content[696,696] startTag[657,696]
        attributes[0]: Attribute[663,683] name="transform" value="bogus(2)" name[663,672] value[674,682]
        attributes[1]: Attribute[684,694] name="d" value="M0 0h2" name[684,685] value[687,693]
    childNodes[14]: Text[700,701] value="\n"
    childNodes[15]: Element[701,808] name="g" name[702,703] content[726,804] startTag[701,726] endTag[804,808]
      attributes: Attribute[704,725] name="transform" value="bogus(45)" name[704,713] value[715,724]
      childNodes[0]: Element[726,765] name="path" selfClosing name[727,731] content[765,765] startTag[726,765]
        attributes[0]: Attribute[732,752] name="transform" value="scale(2)" name[732,741] value[743,751]
        attributes[1]: Attribute[753,763] name="d" value="M0 0h1" name[753,754] value[756,762]
      childNodes[1]: Element[765,804] name="path" selfClosing name[766,770] content[804,804] startTag[765,804]
        attributes[0]: Attribute[771,791] name="transform" value="scale(2)" name[771,780] value[782,790]
        attributes[1]: Attribute[792,802] name="d" value="M0 0h2" name[792,793] value[795,801]
    childNodes[16]: Text[808,809] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#c)"><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><svg transform="scale(2)"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" transform-origin="1 1" d="M0 0h2"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" transform-box="view-box" d="M0 0h2"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><path transform="scale(3)" d="M0 0h2"/></g>
<g><path d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g>
<g transform="rotate(45)"><path transform="bogus(2)" d="M0 0h1"/><path transform="bogus(2)" d="M0 0h2"/></g>
<g transform="bogus(45)"><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#c)"><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g><path transform="scale(2)" d="M0 0h1"/><svg transform="scale(2)"/><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" transform-origin="1 1" d="M0 0h2"/><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" transform-box="view-box" d="M0 0h2"/><path transform="scale(2)" d="M0 0h1"/><path transform="scale(3)" d="M0 0h2"/><path d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/><g transform="rotate(45)"><path transform="bogus(2)" d="M0 0h1"/><path transform="bogus(2)" d="M0 0h2"/></g><g transform="bogus(45)"><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#c)"><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><svg transform="scale(2)"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" transform-origin="1 1" d="M0 0h2"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" transform-box="view-box" d="M0 0h2"/></g>
<g><path transform="scale(2)" d="M0 0h1"/><path transform="scale(3)" d="M0 0h2"/></g>
<g><path d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g>
<g transform="rotate(45)"><path transform="bogus(2)" d="M0 0h1"/><path transform="bogus(2)" d="M0 0h2"/></g>
<g transform="bogus(45)"><path transform="scale(2)" d="M0 0h1"/><path transform="scale(2)" d="M0 0h2"/></g>
</svg>

```
