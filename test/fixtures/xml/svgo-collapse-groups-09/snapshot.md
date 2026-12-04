## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[55,57|59,60|58,59|60,61]" open[45,62|46,54] text[62,70] attr[76,77|79,82|78,79|82,83]" open[70,85|71,75|83,84]/ text[85,90] close[90,101|92,100] text[101,106] attr[116,118|120,121|119,120|121,122]" open[106,123|107,115] text[123,131] attr[137,138|140,143|139,140|143,144]" open[131,146|132,136|144,145]/ text[146,151] close[151,162|153,161] text[162,167] attr[170,179|181,212|180,181|212,213]" attr[214,223|225,232|224,225|232,233]" open[167,234|168,169] text[234,243] attr[246,255|257,266|256,257|266,267]" open[243,268|244,245] text[268,281] attr[287,288|290,293|289,290|293,294]" open[281,296|282,286|294,295]/ text[296,309] attr[315,316|318,321|317,318|321,322]" open[309,324|310,314|322,323]/ text[324,333] close[333,337|335,336] text[337,342] close[342,346|344,345] text[346,351] attr[354,363|365,396|364,365|396,397]" attr[398,407|409,416|408,409|416,417]" open[351,418|352,353] text[418,427] attr[430,439|441,450|440,441|450,451]" open[427,452|428,429] text[452,465] open[465,468|466,467] text[468,485] attr[488,497|499,506|498,499|506,507]" open[485,508|486,487] text[508,529] attr[535,536|538,541|537,538|541,542]" open[529,544|530,534|542,543]/ text[544,565] attr[571,572|574,577|573,574|577,578]" open[565,580|566,570|578,579]/ text[580,597] close[597,601|599,600] text[601,614] close[614,618|616,617] text[618,627] close[627,631|629,630] text[631,636] close[636,640|638,639] text[640,641] close[641,647|643,646] text[647,648] end=648
```

## parses: tree

```
Document[0,648]
  childNodes: Element[0,647] name="svg" name[1,4] content[40,641] startTag[0,40] endTag[641,647]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,101] name="clipPath" name[46,54] content[62,90] startTag[45,62] endTag[90,101]
      attributes: Attribute[55,61] name="id" value="a" name[55,57] value[59,60]
      childNodes[0]: Text[62,70] value="\n       "
      childNodes[1]: Element[70,85] name="path" selfClosing name[71,75] content[85,85] startTag[70,85]
        attributes: Attribute[76,83] name="d" value="..." name[76,77] value[79,82]
      childNodes[2]: Text[85,90] value="\n    "
    childNodes[2]: Text[101,106] value="\n    "
    childNodes[3]: Element[106,162] name="clipPath" name[107,115] content[123,151] startTag[106,123] endTag[151,162]
      attributes: Attribute[116,122] name="id" value="b" name[116,118] value[120,121]
      childNodes[0]: Text[123,131] value="\n       "
      childNodes[1]: Element[131,146] name="path" selfClosing name[132,136] content[146,146] startTag[131,146]
        attributes: Attribute[137,144] name="d" value="..." name[137,138] value[140,143]
      childNodes[2]: Text[146,151] value="\n    "
    childNodes[4]: Text[162,167] value="\n    "
    childNodes[5]: Element[167,346] name="g" name[168,169] content[234,342] startTag[167,234] endTag[342,346]
      attributes[0]: Attribute[170,213] name="transform" value="matrix(0 -1.25 -1.25 0 100 100)" name[170,179] value[181,212]
      attributes[1]: Attribute[214,233] name="clip-path" value="url(#a)" name[214,223] value[225,232]
      childNodes[0]: Text[234,243] value="\n        "
      childNodes[1]: Element[243,337] name="g" name[244,245] content[268,333] startTag[243,268] endTag[333,337]
        attributes: Attribute[246,267] name="transform" value="scale(.2)" name[246,255] value[257,266]
        childNodes[0]: Text[268,281] value="\n            "
        childNodes[1]: Element[281,296] name="path" selfClosing name[282,286] content[296,296] startTag[281,296]
          attributes: Attribute[287,294] name="d" value="..." name[287,288] value[290,293]
        childNodes[2]: Text[296,309] value="\n            "
        childNodes[3]: Element[309,324] name="path" selfClosing name[310,314] content[324,324] startTag[309,324]
          attributes: Attribute[315,322] name="d" value="..." name[315,316] value[318,321]
        childNodes[4]: Text[324,333] value="\n        "
      childNodes[2]: Text[337,342] value="\n    "
    childNodes[6]: Text[346,351] value="\n    "
    childNodes[7]: Element[351,640] name="g" name[352,353] content[418,636] startTag[351,418] endTag[636,640]
      attributes[0]: Attribute[354,397] name="transform" value="matrix(0 -1.25 -1.25 0 100 100)" name[354,363] value[365,396]
      attributes[1]: Attribute[398,417] name="clip-path" value="url(#a)" name[398,407] value[409,416]
      childNodes[0]: Text[418,427] value="\n        "
      childNodes[1]: Element[427,631] name="g" name[428,429] content[452,627] startTag[427,452] endTag[627,631]
        attributes: Attribute[430,451] name="transform" value="scale(.2)" name[430,439] value[441,450]
        childNodes[0]: Text[452,465] value="\n            "
        childNodes[1]: Element[465,618] name="g" name[466,467] content[468,614] startTag[465,468] endTag[614,618]
          childNodes[0]: Text[468,485] value="\n                "
          childNodes[1]: Element[485,601] name="g" name[486,487] content[508,597] startTag[485,508] endTag[597,601]
            attributes: Attribute[488,507] name="clip-path" value="url(#b)" name[488,497] value[499,506]
            childNodes[0]: Text[508,529] value="\n                    "
            childNodes[1]: Element[529,544] name="path" selfClosing name[530,534] content[544,544] startTag[529,544]
              attributes: Attribute[535,542] name="d" value="..." name[535,536] value[538,541]
            childNodes[2]: Text[544,565] value="\n                    "
            childNodes[3]: Element[565,580] name="path" selfClosing name[566,570] content[580,580] startTag[565,580]
              attributes: Attribute[571,578] name="d" value="..." name[571,572] value[574,577]
            childNodes[4]: Text[580,597] value="\n                "
          childNodes[2]: Text[601,614] value="\n            "
        childNodes[2]: Text[618,627] value="\n        "
      childNodes[2]: Text[631,636] value="\n    "
    childNodes[8]: Text[640,641] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <clipPath id="a">
       <path d="..."/>
    </clipPath>
    <clipPath id="b">
       <path d="..."/>
    </clipPath>
    <g transform="matrix(0 -1.25 -1.25 0 100 100)" clip-path="url(#a)">
        <g transform="scale(.2)">
            <path d="..."/>
            <path d="..."/>
        </g>
    </g>
    <g transform="matrix(0 -1.25 -1.25 0 100 100)" clip-path="url(#a)">
        <g transform="scale(.2)">
            <g>
                <g clip-path="url(#b)">
                    <path d="..."/>
                    <path d="..."/>
                </g>
            </g>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><clipPath id="a"><path d="..."/></clipPath><clipPath id="b"><path d="..."/></clipPath><g transform="matrix(0 -1.25 -1.25 0 100 100)" clip-path="url(#a)"><g transform="scale(.2)"><path d="..."/><path d="..."/></g></g><g transform="matrix(0 -1.25 -1.25 0 100 100)" clip-path="url(#a)"><g transform="scale(.2)" clip-path="url(#b)"><path d="..."/><path d="..."/></g></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
