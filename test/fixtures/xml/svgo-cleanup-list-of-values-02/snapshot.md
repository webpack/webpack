## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[54,70|72,91|71,72|91,92]" attr[93,99|101,230|100,101|230,231]" open[45,233|46,53|231,232]/ text[233,247] attr[250,254|256,260|255,256|260,261]" attr[262,278|280,284|279,280|284,285]" attr[286,298|300,301|299,300|301,302]" open[247,303|248,249] text[303,312] attr[318,319|321,380|320,321|380,381]" open[312,383|313,317|381,382]/ text[383,392] attr[398,414|416,420|415,416|420,421]" attr[422,437|439,444|438,439|444,445]" attr[446,447|449,509|448,449|509,510]" open[392,512|393,397|510,511]/ text[512,517] close[517,521|519,520] text[521,522] close[522,528|524,527] text[528,529] end=529
```

## parses: tree

```
Document[0,529]
  childNodes: Element[0,528] name="svg" name[1,4] content[40,522] startTag[0,40] endTag[522,528]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,233] name="polygon" selfClosing name[46,53] content[233,233] startTag[45,233]
      attributes[0]: Attribute[54,92] name="stroke-dasharray" value="200.22222 200.22522" name[54,70] value[72,91]
      attributes[1]: Attribute[93,231] name="points" value="413.74712,290.95212 290.75632  ,  343.89942 183.40744 ,263.8582523 199.05334,  130.871345 322.04442,77.92533 429.39122,157.96555 " name[93,99] value[101,230]
    childNodes[2]: Text[233,247] value="\n    test\n    "
    childNodes[3]: Element[247,521] name="g" name[248,249] content[303,517] startTag[247,303] endTag[517,521]
      attributes[0]: Attribute[250,261] name="fill" value="none" name[250,254] value[256,260]
      attributes[1]: Attribute[262,285] name="stroke-dasharray" value="8, 8" name[262,278] value[280,284]
      attributes[2]: Attribute[286,302] name="stroke-width" value="3" name[286,298] value[300,301]
      childNodes[0]: Text[303,312] value="\n        "
      childNodes[1]: Element[312,383] name="path" selfClosing name[313,317] content[383,383] startTag[312,383]
        attributes: Attribute[318,381] name="d" value="M83 250c69-18 140-40 197-84 33-23 48-62 62-99 2-6 3-12 7-16" name[318,319] value[321,380]
      childNodes[2]: Text[383,392] value="\n        "
      childNodes[3]: Element[392,512] name="path" selfClosing name[393,397] content[512,512] startTag[392,512]
        attributes[0]: Attribute[398,421] name="stroke-dasharray" value="none" name[398,414] value[416,420]
        attributes[1]: Attribute[422,445] name="stroke-linejoin" value="round" name[422,437] value[439,444]
        attributes[2]: Attribute[446,510] name="d" value="M83 250c29-34 57-72 97-94 33-13 69-10 104-11 22 1 45 2 65 13" name[446,447] value[449,509]
      childNodes[4]: Text[512,517] value="\n    "
    childNodes[4]: Text[521,522] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <polygon
  stroke-dasharray="200.22222 200.22522"
  points="413.74712,290.95212 290.75632  ,  343.89942 183.40744 ,263.8582523 199.05334,  130.871345 322.04442,77.92533 429.39122,157.96555 "
/>
    test
    <g fill="none" stroke-dasharray="8, 8" stroke-width="3">
        <path d="M83 250c69-18 140-40 197-84 33-23 48-62 62-99 2-6 3-12 7-16"/>
        <path
  stroke-dasharray="none" stroke-linejoin="round"
  d="M83 250c29-34 57-72 97-94 33-13 69-10 104-11 22 1 45 2 65 13"
/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M413.74712 290.95212 290.75632 343.89942l-107.34888-80.0411677 15.6459-132.9869073L322.04442 77.92533 429.39122 157.96555z"/>
    test
    <g fill="none" stroke-dasharray="8 8" stroke-width="3"><path d="M83 250c69-18 140-40 197-84 33-23 48-62 62-99 2-6 3-12 7-16"/><path d="M83 250c29-34 57-72 97-94 33-13 69-10 104-11 22 1 45 2 65 13"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <polygon stroke-dasharray="200.22222 200.22522" points="413.74712,290.95212 290.75632  ,  343.89942 183.40744 ,263.8582523 199.05334,  130.871345 322.04442,77.92533 429.39122,157.96555 "/>
    test
    <g fill="none" stroke-dasharray="8, 8" stroke-width="3">
        <path d="M83 250c69-18 140-40 197-84 33-23 48-62 62-99 2-6 3-12 7-16"/>
        <path stroke-dasharray="none" stroke-linejoin="round" d="M83 250c29-34 57-72 97-94 33-13 69-10 104-11 22 1 45 2 65 13"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <polygon stroke-dasharray="200.22222 200.22522" points="413.74712,290.95212 290.75632  ,  343.89942 183.40744 ,263.8582523 199.05334,  130.871345 322.04442,77.92533 429.39122,157.96555 "/>
    test
    <g fill="none" stroke-dasharray="8, 8" stroke-width="3">
        <path d="M83 250c69-18 140-40 197-84 33-23 48-62 62-99 2-6 3-12 7-16"/>
        <path stroke-dasharray="none" stroke-linejoin="round" d="M83 250c29-34 57-72 97-94 33-13 69-10 104-11 22 1 45 2 65 13"/>
    </g>
</svg>

```
