## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,94|89,93] text[94,103] attr[112,114|116,117|115,116|117,118]" open[103,119|104,111] text[119,132] open[132,139|133,137|137,138]/ text[139,148] close[148,158|150,157] text[158,167] attr[176,186|188,195|187,188|195,196]" attr[197,199|201,202|200,201|202,203]" open[167,205|168,175|203,204]/ text[205,210] close[210,217|212,216] text[217,222] open[222,225|223,224] text[225,234] open[234,242|235,241] text[242,255] open[255,259|256,257|257,258]/ text[259,268] close[268,277|270,276] text[277,286] attr[292,293|295,298|294,295|298,299]" open[286,301|287,291|299,300]/ text[301,306] close[306,310|308,309] text[310,311] close[311,317|313,316] text[317,318] end=318
```

## parses: tree

```
Document[0,318]
  childNodes: Element[0,317] name="svg" name[1,4] content[83,311] startTag[0,83] endTag[311,317]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,217] name="defs" name[89,93] content[94,210] startTag[88,94] endTag[210,217]
      childNodes[0]: Text[94,103] value="\n        "
      childNodes[1]: Element[103,158] name="pattern" name[104,111] content[119,148] startTag[103,119] endTag[148,158]
        attributes: Attribute[112,118] name="id" value="a" name[112,114] value[116,117]
        childNodes[0]: Text[119,132] value="\n            "
        childNodes[1]: Element[132,139] name="rect" selfClosing name[133,137] content[139,139] startTag[132,139]
        childNodes[2]: Text[139,148] value="\n        "
      childNodes[2]: Text[158,167] value="\n        "
      childNodes[3]: Element[167,205] name="pattern" selfClosing name[168,175] content[205,205] startTag[167,205]
        attributes[0]: Attribute[176,196] name="xlink:href" value="url(#a)" name[176,186] value[188,195]
        attributes[1]: Attribute[197,203] name="id" value="b" name[197,199] value[201,202]
      childNodes[4]: Text[205,210] value="\n    "
    childNodes[2]: Text[217,222] value="\n    "
    childNodes[3]: Element[222,310] name="g" name[223,224] content[225,306] startTag[222,225] endTag[306,310]
      childNodes[0]: Text[225,234] value="\n        "
      childNodes[1]: Element[234,277] name="marker" name[235,241] content[242,268] startTag[234,242] endTag[268,277]
        childNodes[0]: Text[242,255] value="\n            "
        childNodes[1]: Element[255,259] name="a" selfClosing name[256,257] content[259,259] startTag[255,259]
        childNodes[2]: Text[259,268] value="\n        "
      childNodes[2]: Text[277,286] value="\n        "
      childNodes[3]: Element[286,301] name="path" selfClosing name[287,291] content[301,301] startTag[286,301]
        attributes: Attribute[292,299] name="d" value="..." name[292,293] value[295,298]
      childNodes[4]: Text[301,306] value="\n    "
    childNodes[4]: Text[310,311] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
        <pattern id="a">
            <rect/>
        </pattern>
        <pattern xlink:href="url(#a)" id="b"/>
    </defs>
    <g>
        <marker>
            <a/>
        </marker>
        <path d="..."/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><pattern id="a"><rect/></pattern><pattern id="b" xlink:href="url(#a)"/><path d="..."/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
