## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,78|53,54|78,79]" open[45,81|46,50|79,80]/ text[81,86] attr[92,93|95,120|94,95|120,121]" open[86,123|87,91|121,122]/ text[123,128] attr[134,135|137,162|136,137|162,163]" open[128,165|129,133|163,164]/ text[165,170] attr[176,177|179,204|178,179|204,205]" open[170,207|171,175|205,206]/ text[207,212] attr[218,219|221,246|220,221|246,247]" open[212,249|213,217|247,248]/ text[249,250] close[250,256|252,255] text[256,257] end=257
```

## parses: tree

```
Document[0,257]
  childNodes: Element[0,256] name="svg" name[1,4] content[40,250] startTag[0,40] endTag[250,256]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,81] name="path" selfClosing name[46,50] content[81,81] startTag[45,81]
      attributes: Attribute[51,79] name="d" value="M10 10 h 80 v 80 h -80 z" name[51,52] value[54,78]
    childNodes[2]: Text[81,86] value="\n    "
    childNodes[3]: Element[86,123] name="path" selfClosing name[87,91] content[123,123] startTag[86,123]
      attributes: Attribute[92,121] name="d" value="M10 -90 h 80 v 80 h -80 z" name[92,93] value[95,120]
    childNodes[4]: Text[123,128] value="\n    "
    childNodes[5]: Element[128,165] name="path" selfClosing name[129,133] content[165,165] startTag[128,165]
      attributes: Attribute[134,163] name="d" value="M110 10 h 80 v 80 h -80 z" name[134,135] value[137,162]
    childNodes[6]: Text[165,170] value="\n    "
    childNodes[7]: Element[170,207] name="path" selfClosing name[171,175] content[207,207] startTag[170,207]
      attributes: Attribute[176,205] name="d" value="M10 110 h 80 v 80 h -80 z" name[176,177] value[179,204]
    childNodes[8]: Text[207,212] value="\n    "
    childNodes[9]: Element[212,249] name="path" selfClosing name[213,217] content[249,249] startTag[212,249]
      attributes: Attribute[218,247] name="d" value="M-90 10 h 80 v 80 h -80 z" name[218,219] value[221,246]
    childNodes[10]: Text[249,250] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10 h 80 v 80 h -80 z"/>
    <path d="M10 -90 h 80 v 80 h -80 z"/>
    <path d="M110 10 h 80 v 80 h -80 z"/>
    <path d="M10 110 h 80 v 80 h -80 z"/>
    <path d="M-90 10 h 80 v 80 h -80 z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 10H90V90H10"/><path d="M10-90h80v80h-80"/><path d="M110 10h80v80h-80"/><path d="M10 110h80v80h-80"/><path d="M-90 10h80v80h-80"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
