## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[77,79|81,82|80,81|82,83]" open[67,84|68,76] text[84,93] attr[101,103|105,107|104,105|107,108]" attr[109,111|113,115|112,113|115,116]" attr[117,118|120,122|119,120|122,123]" open[93,125|94,100|123,124]/ text[125,130] close[130,141|132,140] text[141,146] attr[154,156|158,159|157,158|159,160]" open[146,161|147,153] text[161,170] attr[185,189|191,199|190,191|199,200]" open[170,202|171,184|200,201]/ text[202,207] close[207,216|209,215] text[216,221] attr[224,230|232,239|231,232|239,240]" open[221,241|222,223] text[241,250] attr[253,262|264,271|263,264|271,272]" open[250,273|251,252] text[273,286] attr[294,296|298,300|297,298|300,301]" attr[302,304|306,308|305,306|308,309]" attr[310,311|313,315|312,313|315,316]" attr[317,321|323,329|322,323|329,330]" attr[331,333|335,337|334,335|337,338]" open[286,340|287,293|338,339]/ text[340,349] close[349,353|351,352] text[353,358] close[358,362|360,361] text[362,367] attr[370,375|377,391|376,377|391,392]" open[367,393|368,369] text[393,402] attr[405,414|416,423|415,416|423,424]" open[402,425|403,404] text[425,438] attr[446,448|450,452|449,450|452,453]" attr[454,456|458,460|457,458|460,461]" attr[462,463|465,467|464,465|467,468]" attr[469,473|475,479|474,475|479,480]" attr[481,483|485,487|484,485|487,488]" open[438,490|439,445|488,489]/ text[490,499] close[499,503|501,502] text[503,508] close[508,512|510,511] text[512,517] attr[525,527|529,531|528,529|531,532]" attr[533,535|537,539|536,537|539,540]" attr[541,542|544,546|543,544|546,547]" attr[548,554|556,561|555,556|561,562]" attr[563,575|577,579|576,577|579,580]" attr[581,585|587,591|586,587|591,592]" open[517,594|518,524|592,593]/ text[594,595] close[595,601|597,600] text[601,602] end=602
```

## parses: tree

```
Document[0,602]
  childNodes: Element[0,601] name="svg" name[1,4] content[62,595] startTag[0,62] endTag[595,601]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,141] name="clipPath" name[68,76] content[84,130] startTag[67,84] endTag[130,141]
      attributes: Attribute[77,83] name="id" value="a" name[77,79] value[81,82]
      childNodes[0]: Text[84,93] value="\n        "
      childNodes[1]: Element[93,125] name="circle" selfClosing name[94,100] content[125,125] startTag[93,125]
        attributes[0]: Attribute[101,108] name="cx" value="25" name[101,103] value[105,107]
        attributes[1]: Attribute[109,116] name="cy" value="15" name[109,111] value[113,115]
        attributes[2]: Attribute[117,123] name="r" value="10" name[117,118] value[120,122]
      childNodes[2]: Text[125,130] value="\n    "
    childNodes[2]: Text[141,146] value="\n    "
    childNodes[3]: Element[146,216] name="filter" name[147,153] content[161,207] startTag[146,161] endTag[207,216]
      attributes: Attribute[154,160] name="id" value="b" name[154,156] value[158,159]
      childNodes[0]: Text[161,170] value="\n        "
      childNodes[1]: Element[170,202] name="feColorMatrix" selfClosing name[171,184] content[202,202] startTag[170,202]
        attributes: Attribute[185,200] name="type" value="saturate" name[185,189] value[191,199]
      childNodes[2]: Text[202,207] value="\n    "
    childNodes[4]: Text[216,221] value="\n    "
    childNodes[5]: Element[221,362] name="g" name[222,223] content[241,358] startTag[221,241] endTag[358,362]
      attributes: Attribute[224,240] name="filter" value="url(#b)" name[224,230] value[232,239]
      childNodes[0]: Text[241,250] value="\n        "
      childNodes[1]: Element[250,353] name="g" name[251,252] content[273,349] startTag[250,273] endTag[349,353]
        attributes: Attribute[253,272] name="clip-path" value="url(#a)" name[253,262] value[264,271]
        childNodes[0]: Text[273,286] value="\n            "
        childNodes[1]: Element[286,340] name="circle" selfClosing name[287,293] content[340,340] startTag[286,340]
          attributes[0]: Attribute[294,301] name="cx" value="30" name[294,296] value[298,300]
          attributes[1]: Attribute[302,309] name="cy" value="10" name[302,304] value[306,308]
          attributes[2]: Attribute[310,316] name="r" value="10" name[310,311] value[313,315]
          attributes[3]: Attribute[317,330] name="fill" value="yellow" name[317,321] value[323,329]
          attributes[4]: Attribute[331,338] name="id" value="c1" name[331,333] value[335,337]
        childNodes[2]: Text[340,349] value="\n        "
      childNodes[2]: Text[353,358] value="\n    "
    childNodes[6]: Text[362,367] value="\n    "
    childNodes[7]: Element[367,512] name="g" name[368,369] content[393,508] startTag[367,393] endTag[508,512]
      attributes: Attribute[370,392] name="style" value="filter:url(#b)" name[370,375] value[377,391]
      childNodes[0]: Text[393,402] value="\n        "
      childNodes[1]: Element[402,503] name="g" name[403,404] content[425,499] startTag[402,425] endTag[499,503]
        attributes: Attribute[405,424] name="clip-path" value="url(#a)" name[405,414] value[416,423]
        childNodes[0]: Text[425,438] value="\n            "
        childNodes[1]: Element[438,490] name="circle" selfClosing name[439,445] content[490,490] startTag[438,490]
          attributes[0]: Attribute[446,453] name="cx" value="20" name[446,448] value[450,452]
          attributes[1]: Attribute[454,461] name="cy" value="10" name[454,456] value[458,460]
          attributes[2]: Attribute[462,468] name="r" value="10" name[462,463] value[465,467]
          attributes[3]: Attribute[469,480] name="fill" value="blue" name[469,473] value[475,479]
          attributes[4]: Attribute[481,488] name="id" value="c2" name[481,483] value[485,487]
        childNodes[2]: Text[490,499] value="\n        "
      childNodes[2]: Text[503,508] value="\n    "
    childNodes[8]: Text[512,517] value="\n    "
    childNodes[9]: Element[517,594] name="circle" selfClosing name[518,524] content[594,594] startTag[517,594]
      attributes[0]: Attribute[525,532] name="cx" value="25" name[525,527] value[529,531]
      attributes[1]: Attribute[533,540] name="cy" value="15" name[533,535] value[537,539]
      attributes[2]: Attribute[541,547] name="r" value="10" name[541,542] value[544,546]
      attributes[3]: Attribute[548,562] name="stroke" value="black" name[548,554] value[556,561]
      attributes[4]: Attribute[563,580] name="stroke-width" value=".1" name[563,575] value[577,579]
      attributes[5]: Attribute[581,592] name="fill" value="none" name[581,585] value[587,591]
    childNodes[10]: Text[594,595] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <clipPath id="a">
        <circle cx="25" cy="15" r="10"/>
    </clipPath>
    <filter id="b">
        <feColorMatrix type="saturate"/>
    </filter>
    <g filter="url(#b)">
        <g clip-path="url(#a)">
            <circle cx="30" cy="10" r="10" fill="yellow" id="c1"/>
        </g>
    </g>
    <g style="filter:url(#b)">
        <g clip-path="url(#a)">
            <circle cx="20" cy="10" r="10" fill="blue" id="c2"/>
        </g>
    </g>
    <circle cx="25" cy="15" r="10" stroke="black" stroke-width=".1" fill="none"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><clipPath id="a"><circle cx="25" cy="15" r="10"/></clipPath><filter id="b"><feColorMatrix type="saturate"/></filter><g filter="url(#b)"><g clip-path="url(#a)"><circle cx="30" cy="10" id="c1" r="10" fill="#ff0"/></g></g><g style="filter:url(#b)"><g clip-path="url(#a)"><circle cx="20" cy="10" id="c2" r="10" fill="blue"/></g></g><circle cx="25" cy="15" r="10" fill="none" stroke="#000" stroke-width=".1"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
