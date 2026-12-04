## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,59|54,55|59,60]" open[45,61|46,47] text[61,70] attr[73,77|79,82|78,79|82,83]" attr[84,89|91,95|90,91|95,96]" attr[97,103|105,109|104,105|109,110]" open[70,111|71,72] text[111,137] close[137,141|139,140] text[141,150] open[150,153|151,152] text[153,164] attr[170,174|176,179|175,176|179,180]" attr[181,186|188,192|187,188|192,193]" open[164,196|165,169|194,195]/ text[196,207] attr[217,221|223,226|222,223|226,227]" attr[228,233|235,239|234,235|239,240]" open[207,243|208,216|241,242]/ text[243,252] close[252,256|254,255] text[256,265] attr[273,277|279,282|278,279|282,283]" attr[284,289|291,295|290,291|295,296]" attr[297,302|304,308|303,304|308,309]" open[265,311|266,272|309,310]/ text[311,316] close[316,320|318,319] text[320,321] close[321,327|323,326] text[327,328] end=328
```

## parses: tree

```
Document[0,328]
  childNodes: Element[0,327] name="svg" name[1,4] content[40,321] startTag[0,40] endTag[321,327]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,320] name="g" name[46,47] content[61,316] startTag[45,61] endTag[316,320]
      attributes: Attribute[48,60] name="attr1" value="val1" name[48,53] value[55,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,141] name="g" name[71,72] content[111,137] startTag[70,111] endTag[137,141]
        attributes[0]: Attribute[73,83] name="fill" value="red" name[73,77] value[79,82]
        attributes[1]: Attribute[84,96] name="color" value="#000" name[84,89] value[91,95]
        attributes[2]: Attribute[97,110] name="stroke" value="blue" name[97,103] value[105,109]
        childNodes: Text[111,137] value="\n            text\n        "
      childNodes[2]: Text[141,150] value="\n        "
      childNodes[3]: Element[150,256] name="g" name[151,152] content[153,252] startTag[150,153] endTag[252,256]
        childNodes[0]: Text[153,164] value="\n          "
        childNodes[1]: Element[164,196] name="rect" selfClosing name[165,169] content[196,196] startTag[164,196]
          attributes[0]: Attribute[170,180] name="fill" value="red" name[170,174] value[176,179]
          attributes[1]: Attribute[181,193] name="color" value="#000" name[181,186] value[188,192]
        childNodes[2]: Text[196,207] value="\n          "
        childNodes[3]: Element[207,243] name="ellipsis" selfClosing name[208,216] content[243,243] startTag[207,243]
          attributes[0]: Attribute[217,227] name="fill" value="red" name[217,221] value[223,226]
          attributes[1]: Attribute[228,240] name="color" value="#000" name[228,233] value[235,239]
        childNodes[4]: Text[243,252] value="\n        "
      childNodes[4]: Text[256,265] value="\n        "
      childNodes[5]: Element[265,311] name="circle" selfClosing name[266,272] content[311,311] startTag[265,311]
        attributes[0]: Attribute[273,283] name="fill" value="red" name[273,277] value[279,282]
        attributes[1]: Attribute[284,296] name="color" value="#000" name[284,289] value[291,295]
        attributes[2]: Attribute[297,309] name="attr3" value="val3" name[297,302] value[304,308]
      childNodes[6]: Text[311,316] value="\n    "
    childNodes[2]: Text[320,321] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g attr1="val1">
        <g fill="red" color="#000" stroke="blue">
            text
        </g>
        <g>
          <rect fill="red" color="#000"/>
          <ellipsis fill="red" color="#000"/>
        </g>
        <circle fill="red" color="#000" attr3="val3"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g attr1="val1" color="#000" fill="red"><g stroke="blue">
            text
        </g><rect/><ellipsis/><circle attr3="val3"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
