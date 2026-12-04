## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[54,56|58,59|57,58|59,60]" attr[61,63|65,66|64,65|66,67]" open[45,69|46,53|67,68]/ text[69,74] attr[83,85|87,91|86,87|91,92]" attr[93,95|97,98|96,97|98,99]" open[74,101|75,82|99,100]/ text[101,106] attr[115,117|119,120|118,119|120,121]" attr[122,124|126,130|125,126|130,131]" open[106,133|107,114|131,132]/ text[133,138] open[138,149|139,146|147,148]/ text[149,150] close[150,156|152,155] text[156,157] end=157
```

## parses: tree

```
Document[0,157]
  childNodes: Element[0,156] name="svg" name[1,4] content[40,150] startTag[0,40] endTag[150,156]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,69] name="ellipse" selfClosing name[46,53] content[69,69] startTag[45,69]
      attributes[0]: Attribute[54,60] name="rx" value="5" name[54,56] value[58,59]
      attributes[1]: Attribute[61,67] name="ry" value="5" name[61,63] value[65,66]
    childNodes[2]: Text[69,74] value="\n    "
    childNodes[3]: Element[74,101] name="ellipse" selfClosing name[75,82] content[101,101] startTag[74,101]
      attributes[0]: Attribute[83,92] name="rx" value="auto" name[83,85] value[87,91]
      attributes[1]: Attribute[93,99] name="ry" value="5" name[93,95] value[97,98]
    childNodes[4]: Text[101,106] value="\n    "
    childNodes[5]: Element[106,133] name="ellipse" selfClosing name[107,114] content[133,133] startTag[106,133]
      attributes[0]: Attribute[115,121] name="rx" value="5" name[115,117] value[119,120]
      attributes[1]: Attribute[122,131] name="ry" value="auto" name[122,124] value[126,130]
    childNodes[6]: Text[133,138] value="\n    "
    childNodes[7]: Element[138,149] name="ellipse" selfClosing name[139,146] content[149,149] startTag[138,149]
    childNodes[8]: Text[149,150] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <ellipse rx="5" ry="5"/>
    <ellipse rx="auto" ry="5"/>
    <ellipse rx="5" ry="auto"/>
    <ellipse/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="5"/><circle r="5"/><circle r="5"/><ellipse/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
