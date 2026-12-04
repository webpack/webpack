## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,62|48,49|62,63]" open[0,64|1,4] text[64,69] open[69,76|70,75] text[76,119] close[119,127|121,126] text[127,132] attr[140,142|144,150|143,144|150,151]" attr[152,153|155,157|154,155|157,158]" open[132,159|133,139] text[159,168] attr[184,196|198,199|197,198|199,200]" open[168,202|169,183|200,201]/ text[202,207] close[207,216|209,215] text[216,221] attr[227,233|235,247|234,235|247,248]" attr[249,253|255,258|254,255|258,259]" attr[260,261|263,285|262,263|285,286]" open[221,288|222,226|286,287]/ text[288,293] attr[299,305|307,319|306,307|319,320]" attr[321,325|327,330|326,327|330,331]" attr[332,333|335,361|334,335|361,362]" open[293,364|294,298|362,363]/ text[364,369] attr[375,380|382,401|381,382|401,402]" attr[403,407|409,412|408,409|412,413]" attr[414,415|417,441|416,417|441,442]" open[369,444|370,374|442,443]/ text[444,449] attr[455,460|462,481|461,462|481,482]" attr[483,487|489,492|488,489|492,493]" attr[494,495|497,525|496,497|525,526]" open[449,528|450,454|526,527]/ text[528,533] attr[539,544|546,548|545,546|548,549]" attr[550,554|556,559|555,556|559,560]" attr[561,562|564,588|563,564|588,589]" open[533,591|534,538|589,590]/ text[591,596] attr[602,607|609,611|608,609|611,612]" attr[613,617|619,622|618,619|622,623]" attr[624,625|627,655|626,627|655,656]" open[596,658|597,601|656,657]/ text[658,659] close[659,665|661,664] text[665,666] end=666
```

## parses: tree

```
Document[0,666]
  childNodes: Element[0,665] name="svg" name[1,4] content[64,659] startTag[0,64] endTag[659,665]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="viewBox" value="-5 -5 300 300" name[40,47] value[49,62]
    childNodes[0]: Text[64,69] value="\n    "
    childNodes[1]: Element[69,127] name="style" name[70,75] content[76,119] startTag[69,76] endTag[119,127]
      childNodes: Text[76,119] value="\n        path.lg{filter:url(#blurMe);}\n    "
    childNodes[2]: Text[127,132] value="\n    "
    childNodes[3]: Element[132,216] name="filter" name[133,139] content[159,207] startTag[132,159] endTag[207,216]
      attributes[0]: Attribute[140,151] name="id" value="blurMe" name[140,142] value[144,150]
      attributes[1]: Attribute[152,158] name="x" value=".1" name[152,153] value[155,157]
      childNodes[0]: Text[159,168] value="\n        "
      childNodes[1]: Element[168,202] name="feGaussianBlur" selfClosing name[169,183] content[202,202] startTag[168,202]
        attributes: Attribute[184,200] name="stdDeviation" value="5" name[184,196] value[198,199]
      childNodes[2]: Text[202,207] value="\n    "
    childNodes[4]: Text[216,221] value="\n    "
    childNodes[5]: Element[221,288] name="path" selfClosing name[222,226] content[288,288] startTag[221,288]
      attributes[0]: Attribute[227,248] name="filter" value="url(#blurMe)" name[227,233] value[235,247]
      attributes[1]: Attribute[249,259] name="fill" value="red" name[249,253] value[255,258]
      attributes[2]: Attribute[260,286] name="d" value="M 0 0 H 100 V 80 H 0 z" name[260,261] value[263,285]
    childNodes[6]: Text[288,293] value="\n    "
    childNodes[7]: Element[293,364] name="path" selfClosing name[294,298] content[364,364] startTag[293,364]
      attributes[0]: Attribute[299,320] name="filter" value="url(#blurMe)" name[299,305] value[307,319]
      attributes[1]: Attribute[321,331] name="fill" value="red" name[321,325] value[327,330]
      attributes[2]: Attribute[332,362] name="d" value="M 200 0 H 300 V 80 H 200 z" name[332,333] value[335,361]
    childNodes[8]: Text[364,369] value="\n    "
    childNodes[9]: Element[369,444] name="path" selfClosing name[370,374] content[444,444] startTag[369,444]
      attributes[0]: Attribute[375,402] name="style" value="filter:url(#blurMe)" name[375,380] value[382,401]
      attributes[1]: Attribute[403,413] name="fill" value="red" name[403,407] value[409,412]
      attributes[2]: Attribute[414,442] name="d" value="M 0 100 h 100 v 80 H 0 z" name[414,415] value[417,441]
    childNodes[10]: Text[444,449] value="\n    "
    childNodes[11]: Element[449,528] name="path" selfClosing name[450,454] content[528,528] startTag[449,528]
      attributes[0]: Attribute[455,482] name="style" value="filter:url(#blurMe)" name[455,460] value[462,481]
      attributes[1]: Attribute[483,493] name="fill" value="red" name[483,487] value[489,492]
      attributes[2]: Attribute[494,526] name="d" value="M 200 100 H 300 v 80 H 200 z" name[494,495] value[497,525]
    childNodes[12]: Text[528,533] value="\n    "
    childNodes[13]: Element[533,591] name="path" selfClosing name[534,538] content[591,591] startTag[533,591]
      attributes[0]: Attribute[539,549] name="class" value="lg" name[539,544] value[546,548]
      attributes[1]: Attribute[550,560] name="fill" value="red" name[550,554] value[556,559]
      attributes[2]: Attribute[561,589] name="d" value="M 0 200 h 100 v 80 H 0 z" name[561,562] value[564,588]
    childNodes[14]: Text[591,596] value="\n    "
    childNodes[15]: Element[596,658] name="path" selfClosing name[597,601] content[658,658] startTag[596,658]
      attributes[0]: Attribute[602,612] name="class" value="lg" name[602,607] value[609,611]
      attributes[1]: Attribute[613,623] name="fill" value="red" name[613,617] value[619,622]
      attributes[2]: Attribute[624,656] name="d" value="M 200 200 H 300 v 80 H 200 z" name[624,625] value[627,655]
    childNodes[16]: Text[658,659] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 300 300">
    <style>
        path.lg{filter:url(#blurMe);}
    </style>
    <filter id="blurMe" x=".1">
        <feGaussianBlur stdDeviation="5"/>
    </filter>
    <path filter="url(#blurMe)" fill="red" d="M 0 0 H 100 V 80 H 0 z"/>
    <path filter="url(#blurMe)" fill="red" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="filter:url(#blurMe)" fill="red" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="filter:url(#blurMe)" fill="red" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" fill="red" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" fill="red" d="M 200 200 H 300 v 80 H 200 z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="-5 -5 300 300" xmlns="http://www.w3.org/2000/svg"><style>path.lg{filter:url(#blurMe)}</style><filter id="blurMe" x=".1"><feGaussianBlur stdDeviation="5"/></filter><path d="M0 0h100v80H0z" fill="red" filter="url(#blurMe)"/><path d="M200 0h100v80h-100z" fill="red" filter="url(#blurMe)"/><path d="M0 100h100v80H0z" fill="red" style="filter:url(#blurMe)"/><path d="M200 100h100v80h-100z" fill="red" style="filter:url(#blurMe)"/><path d="M0 200h100v80H0z" fill="red" class="lg"/><path d="M200 200h100v80h-100z" fill="red" class="lg"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
