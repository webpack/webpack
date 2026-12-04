## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,85|53,54|85,86]" open[45,88|46,50|86,87]/ text[88,93] attr[99,100|102,123|101,102|123,124]" open[93,126|94,98|124,125]/ text[126,131] attr[137,138|140,175|139,140|175,176]" open[131,178|132,136|176,177]/ text[178,183] attr[189,190|192,231|191,192|231,232]" open[183,234|184,188|232,233]/ text[234,235] close[235,241|237,240] text[241,242] end=242
```

## parses: tree

```
Document[0,242]
  childNodes: Element[0,241] name="svg" name[1,4] content[40,235] startTag[0,40] endTag[235,241]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,88] name="path" selfClosing name[46,50] content[88,88] startTag[45,88]
      attributes: Attribute[51,86] name="d" value="M 10.3467,50.09 L 10.0000,50.20" name[51,52] value[54,85]
    childNodes[2]: Text[88,93] value="\n    "
    childNodes[3]: Element[93,126] name="path" selfClosing name[94,98] content[126,126] startTag[93,126]
      attributes: Attribute[99,124] name="d" value="m 10 10 l 1 1 M 20 20" name[99,100] value[102,123]
    childNodes[4]: Text[126,131] value="\n    "
    childNodes[5]: Element[131,178] name="path" selfClosing name[132,136] content[178,178] startTag[131,178]
      attributes: Attribute[137,176] name="d" value="m 0 0 l .1133 1 l .1133 2 l .1133 3" name[137,138] value[140,175]
    childNodes[6]: Text[178,183] value="\n    "
    childNodes[7]: Element[183,234] name="path" selfClosing name[184,188] content[234,234] startTag[183,234]
      attributes: Attribute[189,232] name="d" value="m 0 0 l .0025 3 .0025 2 .0025 3 .0025 2" name[189,190] value[192,231]
    childNodes[8]: Text[234,235] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10.3467,50.09 L 10.0000,50.20"/>
    <path d="m 10 10 l 1 1 M 20 20"/>
    <path d="m 0 0 l .1133 1 l .1133 2 l .1133 3"/>
    <path d="m 0 0 l .0025 3 .0025 2 .0025 3 .0025 2"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10.3467 50.09"/><path d="M20 20"/><path d="m0 0 .1133 1 .1133 2 .1133 3"/><path d="m0 0 .0025 3 .0025 2 .0025 3 .0025 2"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
