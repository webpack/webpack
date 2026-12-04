## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,77|53,54|77,78]" open[45,80|46,50|78,79]/ text[80,85] attr[91,92|94,141|93,94|141,142]" open[85,144|86,90|142,143]/ text[144,149] attr[155,156|158,207|157,158|207,208]" open[149,210|150,154|208,209]/ text[210,215] attr[221,222|224,259|223,224|259,260]" open[215,262|216,220|260,261]/ text[262,267] attr[273,274|276,313|275,276|313,314]" open[267,316|268,272|314,315]/ text[316,321] attr[327,328|330,379|329,330|379,380]" open[321,382|322,326|380,381]/ text[382,387] attr[393,394|396,416|395,396|416,417]" open[387,419|388,392|417,418]/ text[419,420] close[420,426|422,425] text[426,427] end=427
```

## parses: tree

```
Document[0,427]
  childNodes: Element[0,426] name="svg" name[1,4] content[40,420] startTag[0,40] endTag[420,426]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,80] name="path" selfClosing name[46,50] content[80,80] startTag[45,80]
      attributes: Attribute[51,78] name="d" value="M 10,50 l 20,30 L 20,30" name[51,52] value[54,77]
    childNodes[2]: Text[80,85] value="\n    "
    childNodes[3]: Element[85,144] name="path" selfClosing name[86,90] content[144,144] startTag[85,144]
      attributes: Attribute[91,142] name="d" value="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70" name[91,92] value[94,141]
    childNodes[4]: Text[144,149] value="\n    "
    childNodes[5]: Element[149,210] name="path" selfClosing name[150,154] content[210,210] startTag[149,210]
      attributes: Attribute[155,208] name="d" value="M 10,50 c 20,30 40,50 60,70 s 20,40 40,50 L 10,20" name[155,156] value[158,207]
    childNodes[6]: Text[210,215] value="\n    "
    childNodes[7]: Element[215,262] name="path" selfClosing name[216,220] content[262,262] startTag[215,262]
      attributes: Attribute[221,260] name="d" value="M 10,50 q 20,60 30,70 Q 20,60 30,70" name[221,222] value[224,259]
    childNodes[8]: Text[262,267] value="\n    "
    childNodes[9]: Element[267,316] name="path" selfClosing name[268,272] content[316,316] startTag[267,316]
      attributes: Attribute[273,314] name="d" value="M 10,50 q 20,60 30,70 t 40,70 L 10,20" name[273,274] value[276,313]
    childNodes[10]: Text[316,321] value="\n    "
    childNodes[11]: Element[321,382] name="path" selfClosing name[322,326] content[382,382] startTag[321,382]
      attributes: Attribute[327,380] name="d" value="M 10,50 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70" name[327,328] value[330,379]
    childNodes[12]: Text[382,387] value="\n    "
    childNodes[13]: Element[387,419] name="path" selfClosing name[388,392] content[419,419] startTag[387,419]
      attributes: Attribute[393,417] name="d" value="M1 1 v8 c0-2 0-4 0-6" name[393,394] value[396,416]
    childNodes[14]: Text[419,420] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,50 l 20,30 L 20,30"/>
    <path d="M 10,50 c 20,30 40,50 60,70 C 20,30 40,50 60,70"/>
    <path d="M 10,50 c 20,30 40,50 60,70 s 20,40 40,50 L 10,20"/>
    <path d="M 10,50 q 20,60 30,70 Q 20,60 30,70"/>
    <path d="M 10,50 q 20,60 30,70 t 40,70 L 10,20"/>
    <path d="M 10,50 a 20,60 45 0,1 40,70 A 20,60 45 0,1 40,70"/>
    <path d="M1 1 v8 c0-2 0-4 0-6"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50l20 30-10-50"/><path d="M10 50c20 30 40 50 60 70-50-90-30-70-10-50"/><path d="M10 50c20 30 40 50 60 70s20 40 40 50L10 20"/><path d="M10 50q20 60 30 70-20-60-10-50"/><path d="M10 50q20 60 30 70t40 70l-70-170"/><path d="M10 50a20 60 45 0140 70 20 60 45 01-10-50"/><path d="M1 1v8c0-2 0-4 0-6"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
