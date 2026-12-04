## tokenizes: tokens

```
attr[5,12|14,17|13,14|17,18]" attr[19,26|28,39|27,28|39,40]" attr[41,46|48,74|47,48|74,75]" open[0,76|1,4] text[76,81] open[81,88|82,87] text[88,97] comment[97,162|106,159|97,106]<![CDATA[ text[162,167] close[167,175|169,174] text[175,180] attr[186,187|189,191|188,189|191,192]" attr[193,194|196,198|195,196|198,199]" attr[200,205|207,209|206,207|209,210]" attr[211,217|219,221|218,219|221,222]" attr[223,227|229,230|228,229|230,231]" open[180,233|181,185|231,232]/ text[233,234] close[234,240|236,239] text[240,241] end=241
```

## parses: tree

```
Document[0,241]
  childNodes: Element[0,240] name="svg" name[1,4] content[76,234] startTag[0,76] endTag[234,240]
    attributes[0]: Attribute[5,18] name="version" value="1.1" name[5,12] value[14,17]
    attributes[1]: Attribute[19,40] name="viewBox" value="0 0 100 100" name[19,26] value[28,39]
    attributes[2]: Attribute[41,75] name="xmlns" value="http://www.w3.org/2000/svg" name[41,46] value[48,74]
    childNodes[0]: Text[76,81] value="\n    "
    childNodes[1]: Element[81,175] name="style" name[82,87] content[88,167] startTag[81,88] endTag[167,175]
      childNodes: Text[88,167] value="\n        svg[version=\"1.1\"]{fill:blue;}rect[clip]{fill:green;}\n    "
    childNodes[2]: Text[175,180] value="\n    "
    childNodes[3]: Element[180,233] name="rect" selfClosing name[181,185] content[233,233] startTag[180,233]
      attributes[0]: Attribute[186,192] name="x" value="10" name[186,187] value[189,191]
      attributes[1]: Attribute[193,199] name="y" value="10" name[193,194] value[196,198]
      attributes[2]: Attribute[200,210] name="width" value="80" name[200,205] value[207,209]
      attributes[3]: Attribute[211,222] name="height" value="80" name[211,217] value[219,221]
      attributes[4]: Attribute[223,231] name="clip" value="1" name[223,227] value[229,230]
    childNodes[4]: Text[233,234] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <style>
        svg[version="1.1"]{fill:blue;}rect[clip]{fill:green;}
    </style>
    <rect x="10" y="10" width="80" height="80" clip="1"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>svg[version="1.1"]{fill:blue}rect[clip]{fill:green}</style><rect clip="1" height="80" width="80" x="10" y="10"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
