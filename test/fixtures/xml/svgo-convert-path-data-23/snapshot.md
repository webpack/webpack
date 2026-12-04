## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" open[0,30|1,4] text[30,33] attr[39,48|50,58|49,50|58,59]" attr[60,65|67,96|66,67|96,97]" attr[98,99|101,113|100,101|113,114]" open[33,117|34,38|115,116]/ text[117,120] attr[126,135|137,145|136,137|145,146]" attr[147,153|155,160|154,155|160,161]" attr[162,174|176,178|175,176|178,179]" attr[180,181|183,195|182,183|195,196]" open[120,199|121,125|197,198]/ text[199,200] close[200,206|202,205] text[206,207] end=207
```

## parses: tree

```
Document[0,207]
  childNodes: Element[0,206] name="svg" name[1,4] content[30,200] startTag[0,30] endTag[200,206]
    attributes[0]: Attribute[5,16] name="width" value="200" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="100" name[17,23] value[25,28]
    childNodes[0]: Text[30,33] value="\n  "
    childNodes[1]: Element[33,117] name="path" selfClosing name[34,38] content[117,117] startTag[33,117]
      attributes[0]: Attribute[39,59] name="transform" value="scale(2)" name[39,48] value[50,58]
      attributes[1]: Attribute[60,97] name="style" value="stroke:black;stroke-width:10;" name[60,65] value[67,96]
      attributes[2]: Attribute[98,114] name="d" value="M 20 20 H 80" name[98,99] value[101,113]
    childNodes[2]: Text[117,120] value="\n  "
    childNodes[3]: Element[120,199] name="path" selfClosing name[121,125] content[199,199] startTag[120,199]
      attributes[0]: Attribute[126,146] name="transform" value="scale(2)" name[126,135] value[137,145]
      attributes[1]: Attribute[147,161] name="stroke" value="black" name[147,153] value[155,160]
      attributes[2]: Attribute[162,179] name="stroke-width" value="10" name[162,174] value[176,178]
      attributes[3]: Attribute[180,196] name="d" value="M 20 20 H 80" name[180,181] value[183,195]
    childNodes[4]: Text[199,200] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="200" height="100">
  <path transform="scale(2)" style="stroke:black;stroke-width:10;" d="M 20 20 H 80"/>
  <path transform="scale(2)" stroke="black" stroke-width="10" d="M 20 20 H 80"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="100" width="200">
  <path d="M 20 20 H 80" transform="scale(2)" style="stroke:black;stroke-width:10;"/>
  <path d="M 20 20 H 80" transform="scale(2)" stroke="black" stroke-width="10"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
