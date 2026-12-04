## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,65|54,55|65,66]" open[45,68|46,47|66,67]/ text[68,73] attr[76,81|83,111|82,83|111,112]" open[73,114|74,75|112,113]/ text[114,119] attr[122,127|129,160|128,129|160,161]" open[119,163|120,121|161,162]/ text[163,164] close[164,170|166,169] text[170,171] end=171
```

## parses: tree

```
Document[0,171]
  childNodes: Element[0,170] name="svg" name[1,4] content[40,164] startTag[0,40] endTag[164,170]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,68] name="g" selfClosing name[46,47] content[68,68] startTag[45,68]
      attributes: Attribute[48,66] name="style" value="fill:#000;" name[48,53] value[55,65]
    childNodes[2]: Text[68,73] value="\n    "
    childNodes[3]: Element[73,114] name="g" selfClosing name[74,75] content[114,114] startTag[73,114]
      attributes: Attribute[76,112] name="style" value="font-family:'Helvetica Neue'" name[76,81] value[83,111]
    childNodes[4]: Text[114,119] value="\n    "
    childNodes[5]: Element[119,163] name="g" selfClosing name[120,121] content[163,163] startTag[119,163]
      attributes: Attribute[122,161] name="style" value="    fill:#000; color: #fff  ;  " name[122,127] value[129,160]
    childNodes[6]: Text[163,164] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g style="fill:#000;"/>
    <g style="font-family:'Helvetica Neue'"/>
    <g style="    fill:#000; color: #fff  ;  "/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="font-family:Helvetica Neue"/><g color="#fff"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
