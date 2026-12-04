## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,60|54,55|60,61]" open[45,63|46,47|61,62]/ text[63,68] attr[71,76|78,83|77,78|83,84]" open[68,86|69,70|84,85]/ text[86,91] attr[97,101|103,116|102,103|116,117]" open[91,119|92,96|117,118]/ text[119,124] attr[130,134|136,151|135,136|151,152]" open[124,154|125,129|152,153]/ text[154,159] attr[165,169|171,207|170,171|207,208]" open[159,210|160,164|208,209]/ text[210,215] attr[221,225|227,244|226,227|244,245]" open[215,247|216,220|245,246]/ text[247,248] close[248,254|250,253] text[254,255] end=255
```

## parses: tree

```
Document[0,255]
  childNodes: Element[0,254] name="svg" name[1,4] content[40,248] startTag[0,40] endTag[248,254]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,63] name="g" selfClosing name[46,47] content[63,63] startTag[45,63]
      attributes: Attribute[48,61] name="color" value="black" name[48,53] value[55,60]
    childNodes[2]: Text[63,68] value="\n    "
    childNodes[3]: Element[68,86] name="g" selfClosing name[69,70] content[86,86] startTag[68,86]
      attributes: Attribute[71,84] name="color" value="BLACK" name[71,76] value[78,83]
    childNodes[4]: Text[86,91] value="\n    "
    childNodes[5]: Element[91,119] name="path" selfClosing name[92,96] content[119,119] startTag[91,119]
      attributes: Attribute[97,117] name="fill" value="rgb(64 64 64)" name[97,101] value[103,116]
    childNodes[6]: Text[119,124] value="\n    "
    childNodes[7]: Element[124,154] name="path" selfClosing name[125,129] content[154,154] startTag[124,154]
      attributes: Attribute[130,152] name="fill" value="rgb(64, 64, 64)" name[130,134] value[136,151]
    childNodes[8]: Text[154,159] value="\n    "
    childNodes[9]: Element[159,210] name="path" selfClosing name[160,164] content[210,210] startTag[159,210]
      attributes: Attribute[165,208] name="fill" value="rgb(86.27451%,86.666667%,87.058824%)" name[165,169] value[171,207]
    childNodes[10]: Text[210,215] value="\n    "
    childNodes[11]: Element[215,247] name="path" selfClosing name[216,220] content[247,247] startTag[215,247]
      attributes: Attribute[221,245] name="fill" value="rgb(-255,100,500)" name[221,225] value[227,244]
    childNodes[12]: Text[247,248] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g color="black"/>
    <g color="BLACK"/>
    <path fill="rgb(64 64 64)"/>
    <path fill="rgb(64, 64, 64)"/>
    <path fill="rgb(86.27451%,86.666667%,87.058824%)"/>
    <path fill="rgb(-255,100,500)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g color="#000"/><g color="#000"/><path fill="rgb(64 64 64)"/><path fill="#404040"/><path fill="#dcddde"/><path fill="#0064ff"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
