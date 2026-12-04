## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,84] open[84,90|85,89] text[90,99] attr[102,104|106,114|105,106|114,115]" open[99,117|100,101|115,116]/ text[117,126] attr[129,131|133,142|132,133|142,143]" open[126,144|127,128] text[144,157] attr[162,168|170,179|169,170|179,180]" open[157,182|158,161|180,181]/ text[182,195] attr[200,206|208,213|207,208|213,214]" open[195,216|196,199|214,215]/ text[216,225] close[225,229|227,228] text[229,238] attr[241,243|245,249|244,245|249,250]" open[238,252|239,240|250,251]/ text[252,261] attr[264,266|268,279|267,268|279,280]" open[261,281|262,263] text[281,294] attr[299,305|307,316|306,307|316,317]" open[294,319|295,298|317,318]/ text[319,328] close[328,332|330,331] text[332,337] close[337,344|339,343] text[344,349] attr[355,356|358,362|357,358|362,363]" attr[364,366|368,369|367,368|369,370]" open[349,372|350,354|370,371]/ text[372,377] attr[382,388|390,392|389,390|392,393]" attr[394,395|397,399|396,397|399,400]" attr[401,402|404,406|403,404|406,407]" open[377,409|378,381|407,408]/ text[409,414] attr[419,425|427,437|426,427|437,438]" open[414,440|415,418|438,439]/ text[440,445] attr[450,456|458,470|457,458|470,471]" open[445,473|446,449|471,472]/ text[473,474] close[474,480|476,479] text[480,481] end=481
```

## parses: tree

```
Document[0,481]
  childNodes: Element[0,480] name="svg" name[1,4] content[79,474] startTag[0,79] endTag[474,480]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:x" value="http://www.w3.org/1999/xlink" name[40,47] value[49,77]
    childNodes[0]: Text[79,84] value="\n    "
    childNodes[1]: Element[84,344] name="defs" name[85,89] content[90,337] startTag[84,90] endTag[337,344]
      childNodes[0]: Text[90,99] value="\n        "
      childNodes[1]: Element[99,117] name="g" selfClosing name[100,101] content[117,117] startTag[99,117]
        attributes: Attribute[102,115] name="id" value="mid-line" name[102,104] value[106,114]
      childNodes[2]: Text[117,126] value="\n        "
      childNodes[3]: Element[126,229] name="g" name[127,128] content[144,225] startTag[126,144] endTag[225,229]
        attributes: Attribute[129,143] name="id" value="line-plus" name[129,131] value[133,142]
        childNodes[0]: Text[144,157] value="\n            "
        childNodes[1]: Element[157,182] name="use" selfClosing name[158,161] content[182,182] startTag[157,182]
          attributes: Attribute[162,180] name="x:href" value="#mid-line" name[162,168] value[170,179]
        childNodes[2]: Text[182,195] value="\n            "
        childNodes[3]: Element[195,216] name="use" selfClosing name[196,199] content[216,216] startTag[195,216]
          attributes: Attribute[200,214] name="x:href" value="#plus" name[200,206] value[208,213]
        childNodes[4]: Text[216,225] value="\n        "
      childNodes[4]: Text[229,238] value="\n        "
      childNodes[5]: Element[238,252] name="g" selfClosing name[239,240] content[252,252] startTag[238,252]
        attributes: Attribute[241,250] name="id" value="plus" name[241,243] value[245,249]
      childNodes[6]: Text[252,261] value="\n        "
      childNodes[7]: Element[261,332] name="g" name[262,263] content[281,328] startTag[261,281] endTag[328,332]
        attributes: Attribute[264,280] name="id" value="line-circle" name[264,266] value[268,279]
        childNodes[0]: Text[281,294] value="\n            "
        childNodes[1]: Element[294,319] name="use" selfClosing name[295,298] content[319,319] startTag[294,319]
          attributes: Attribute[299,317] name="x:href" value="#mid-line" name[299,305] value[307,316]
        childNodes[2]: Text[319,328] value="\n        "
      childNodes[8]: Text[332,337] value="\n    "
    childNodes[2]: Text[344,349] value="\n    "
    childNodes[3]: Element[349,372] name="path" selfClosing name[350,354] content[372,372] startTag[349,372]
      attributes[0]: Attribute[355,363] name="d" value="M0 0" name[355,356] value[358,362]
      attributes[1]: Attribute[364,370] name="id" value="a" name[364,366] value[368,369]
    childNodes[4]: Text[372,377] value="\n    "
    childNodes[5]: Element[377,409] name="use" selfClosing name[378,381] content[409,409] startTag[377,409]
      attributes[0]: Attribute[382,393] name="x:href" value="#a" name[382,388] value[390,392]
      attributes[1]: Attribute[394,400] name="x" value="50" name[394,395] value[397,399]
      attributes[2]: Attribute[401,407] name="y" value="50" name[401,402] value[404,406]
    childNodes[6]: Text[409,414] value="\n    "
    childNodes[7]: Element[414,440] name="use" selfClosing name[415,418] content[440,440] startTag[414,440]
      attributes: Attribute[419,438] name="x:href" value="#line-plus" name[419,425] value[427,437]
    childNodes[8]: Text[440,445] value="\n    "
    childNodes[9]: Element[445,473] name="use" selfClosing name[446,449] content[473,473] startTag[445,473]
      attributes: Attribute[450,471] name="x:href" value="#line-circle" name[450,456] value[458,470]
    childNodes[10]: Text[473,474] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="http://www.w3.org/1999/xlink">
    <defs>
        <g id="mid-line"/>
        <g id="line-plus">
            <use x:href="#mid-line"/>
            <use x:href="#plus"/>
        </g>
        <g id="plus"/>
        <g id="line-circle">
            <use x:href="#mid-line"/>
        </g>
    </defs>
    <path d="M0 0" id="a"/>
    <use x:href="#a" x="50" y="50"/>
    <use x:href="#line-plus"/>
    <use x:href="#line-circle"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="http://www.w3.org/1999/xlink"><defs><g id="mid-line"/><g id="line-plus"><use x:href="#mid-line"/><use x:href="#plus"/></g><g id="plus"/><g id="line-circle"><use x:href="#mid-line"/></g></defs><path id="a" d="M0 0"/><use x:href="#a" x="50" y="50"/><use x:href="#line-plus"/><use x:href="#line-circle"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
