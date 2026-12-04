## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,60|54,55|60,61]" open[45,63|46,47|61,62]/ text[63,68] attr[71,76|78,83|77,78|83,84]" open[68,86|69,70|84,85]/ text[86,91] attr[94,99|101,105|100,101|105,106]" open[91,108|92,93|106,107]/ text[108,113] attr[119,123|125,140|124,125|140,141]" open[113,143|114,118|141,142]/ text[143,148] attr[154,158|160,196|159,160|196,197]" open[148,199|149,153|197,198]/ text[199,204] attr[210,214|216,233|215,216|233,234]" open[204,236|205,209|234,235]/ text[236,241] attr[247,251|253,257|252,253|257,258]" open[241,260|242,246|258,259]/ text[260,261] close[261,267|263,266] text[267,268] end=268
```

## parses: tree

```
Document[0,268]
  childNodes: Element[0,267] name="svg" name[1,4] content[40,261] startTag[0,40] endTag[261,267]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,63] name="g" selfClosing name[46,47] content[63,63] startTag[45,63]
      attributes: Attribute[48,61] name="color" value="black" name[48,53] value[55,60]
    childNodes[2]: Text[63,68] value="\n    "
    childNodes[3]: Element[68,86] name="g" selfClosing name[69,70] content[86,86] startTag[68,86]
      attributes: Attribute[71,84] name="color" value="BLACK" name[71,76] value[78,83]
    childNodes[4]: Text[86,91] value="\n    "
    childNodes[5]: Element[91,108] name="g" selfClosing name[92,93] content[108,108] startTag[91,108]
      attributes: Attribute[94,106] name="color" value="none" name[94,99] value[101,105]
    childNodes[6]: Text[108,113] value="\n    "
    childNodes[7]: Element[113,143] name="path" selfClosing name[114,118] content[143,143] startTag[113,143]
      attributes: Attribute[119,141] name="fill" value="rgb(64, 64, 64)" name[119,123] value[125,140]
    childNodes[8]: Text[143,148] value="\n    "
    childNodes[9]: Element[148,199] name="path" selfClosing name[149,153] content[199,199] startTag[148,199]
      attributes: Attribute[154,197] name="fill" value="rgb(86.27451%,86.666667%,87.058824%)" name[154,158] value[160,196]
    childNodes[10]: Text[199,204] value="\n    "
    childNodes[11]: Element[204,236] name="path" selfClosing name[205,209] content[236,236] startTag[204,236]
      attributes: Attribute[210,234] name="fill" value="rgb(-255,100,500)" name[210,214] value[216,233]
    childNodes[12]: Text[236,241] value="\n    "
    childNodes[13]: Element[241,260] name="path" selfClosing name[242,246] content[260,260] startTag[241,260]
      attributes: Attribute[247,258] name="fill" value="none" name[247,251] value[253,257]
    childNodes[14]: Text[260,261] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g color="black"/>
    <g color="BLACK"/>
    <g color="none"/>
    <path fill="rgb(64, 64, 64)"/>
    <path fill="rgb(86.27451%,86.666667%,87.058824%)"/>
    <path fill="rgb(-255,100,500)"/>
    <path fill="none"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g color="#000"/><g color="#000"/><g color="none"/><path fill="#404040"/><path fill="#dcddde"/><path fill="#0064ff"/><path fill="none"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
