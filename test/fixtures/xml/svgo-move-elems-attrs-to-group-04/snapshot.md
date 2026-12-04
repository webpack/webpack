## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,53|55,59|54,55|59,60]" open[45,61|46,50] text[61,70] open[70,77|71,75|75,76]/ text[77,82] close[82,89|84,88] text[89,94] attr[97,106|108,118|107,108|118,119]" open[94,120|95,96] text[120,129] attr[132,141|143,151|142,143|151,152]" attr[153,157|159,162|158,159|162,163]" open[129,164|130,131] text[164,177] attr[183,184|186,189|185,186|189,190]" open[177,192|178,182|190,191]/ text[192,201] close[201,205|203,204] text[205,214] attr[222,226|228,231|227,228|231,232]" attr[233,242|244,252|243,244|252,253]" open[214,255|215,221|253,254]/ text[255,260] close[260,264|262,263] text[264,269] attr[272,281|283,297|282,283|297,298]" open[269,299|270,271] text[299,308] attr[311,320|322,338|321,322|338,339]" open[308,341|309,310|339,340]/ text[341,350] attr[353,362|364,380|363,364|380,381]" open[350,383|351,352|381,382]/ text[383,388] close[388,392|390,391] text[392,397] attr[400,404|406,416|405,406|416,417]" open[397,418|398,399] text[418,427] attr[430,439|441,457|440,441|457,458]" open[427,460|428,429|458,459]/ text[460,469] attr[472,481|483,499|482,483|499,500]" open[469,502|470,471|500,501]/ text[502,507] close[507,511|509,510] text[511,512] close[512,518|514,517] text[518,519] end=519
```

## parses: tree

```
Document[0,519]
  childNodes: Element[0,518] name="svg" name[1,4] content[40,512] startTag[0,40] endTag[512,518]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,89] name="mask" name[46,50] content[61,82] startTag[45,61] endTag[82,89]
      attributes: Attribute[51,60] name="id" value="mask" name[51,53] value[55,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,77] name="path" selfClosing name[71,75] content[77,77] startTag[70,77]
      childNodes[2]: Text[77,82] value="\n    "
    childNodes[2]: Text[89,94] value="\n    "
    childNodes[3]: Element[94,264] name="g" name[95,96] content[120,260] startTag[94,120] endTag[260,264]
      attributes: Attribute[97,119] name="transform" value="rotate(45)" name[97,106] value[108,118]
      childNodes[0]: Text[120,129] value="\n        "
      childNodes[1]: Element[129,205] name="g" name[130,131] content[164,201] startTag[129,164] endTag[201,205]
        attributes[0]: Attribute[132,152] name="transform" value="scale(2)" name[132,141] value[143,151]
        attributes[1]: Attribute[153,163] name="fill" value="red" name[153,157] value[159,162]
        childNodes[0]: Text[164,177] value="\n            "
        childNodes[1]: Element[177,192] name="path" selfClosing name[178,182] content[192,192] startTag[177,192]
          attributes: Attribute[183,190] name="d" value="..." name[183,184] value[186,189]
        childNodes[2]: Text[192,201] value="\n        "
      childNodes[2]: Text[205,214] value="\n        "
      childNodes[3]: Element[214,255] name="circle" selfClosing name[215,221] content[255,255] startTag[214,255]
        attributes[0]: Attribute[222,232] name="fill" value="red" name[222,226] value[228,231]
        attributes[1]: Attribute[233,253] name="transform" value="scale(2)" name[233,242] value[244,252]
      childNodes[4]: Text[255,260] value="\n    "
    childNodes[4]: Text[264,269] value="\n    "
    childNodes[5]: Element[269,392] name="g" name[270,271] content[299,388] startTag[269,299] endTag[388,392]
      attributes: Attribute[272,298] name="clip-path" value="url(#clipPath)" name[272,281] value[283,297]
      childNodes[0]: Text[299,308] value="\n        "
      childNodes[1]: Element[308,341] name="g" selfClosing name[309,310] content[341,341] startTag[308,341]
        attributes: Attribute[311,339] name="transform" value="translate(10 10)" name[311,320] value[322,338]
      childNodes[2]: Text[341,350] value="\n        "
      childNodes[3]: Element[350,383] name="g" selfClosing name[351,352] content[383,383] startTag[350,383]
        attributes: Attribute[353,381] name="transform" value="translate(10 10)" name[353,362] value[364,380]
      childNodes[4]: Text[383,388] value="\n    "
    childNodes[6]: Text[392,397] value="\n    "
    childNodes[7]: Element[397,511] name="g" name[398,399] content[418,507] startTag[397,418] endTag[507,511]
      attributes: Attribute[400,417] name="mask" value="url(#mask)" name[400,404] value[406,416]
      childNodes[0]: Text[418,427] value="\n        "
      childNodes[1]: Element[427,460] name="g" selfClosing name[428,429] content[460,460] startTag[427,460]
        attributes: Attribute[430,458] name="transform" value="translate(10 10)" name[430,439] value[441,457]
      childNodes[2]: Text[460,469] value="\n        "
      childNodes[3]: Element[469,502] name="g" selfClosing name[470,471] content[502,502] startTag[469,502]
        attributes: Attribute[472,500] name="transform" value="translate(10 10)" name[472,481] value[483,499]
      childNodes[4]: Text[502,507] value="\n    "
    childNodes[8]: Text[511,512] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <mask id="mask">
        <path/>
    </mask>
    <g transform="rotate(45)">
        <g transform="scale(2)" fill="red">
            <path d="..."/>
        </g>
        <circle fill="red" transform="scale(2)"/>
    </g>
    <g clip-path="url(#clipPath)">
        <g transform="translate(10 10)"/>
        <g transform="translate(10 10)"/>
    </g>
    <g mask="url(#mask)">
        <g transform="translate(10 10)"/>
        <g transform="translate(10 10)"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><mask id="mask"><path/></mask><g transform="rotate(45) scale(2)" fill="red"><path d="..."/><circle/></g><g clip-path="url(#clipPath)"><g transform="translate(10 10)"/><g transform="translate(10 10)"/></g><g mask="url(#mask)"><g transform="translate(10 10)"/><g transform="translate(10 10)"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
