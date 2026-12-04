## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,167|54,55|167,168]" open[45,170|46,47|168,169]/ text[170,175] attr[178,183|185,200|184,185|200,201]" open[175,203|176,177|201,202]/ text[203,204] close[204,210|206,209] text[210,211] end=211
```

## parses: tree

```
Document[0,211]
  childNodes: Element[0,210] name="svg" name[1,4] content[40,204] startTag[0,40] endTag[204,210]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,170] name="g" selfClosing name[46,47] content[170,170] startTag[45,170]
      attributes: Attribute[48,168] name="style" value="    fill:#000; c\\olor: #fff; /**/illegal-'declaration/*'; -webkit-blah: 123  ; -webkit-trolo: 'lolo'; illegal2*/" name[48,53] value[55,167]
    childNodes[2]: Text[170,175] value="\n    "
    childNodes[3]: Element[175,203] name="g" selfClosing name[176,177] content[203,203] startTag[175,203]
      attributes: Attribute[178,201] name="style" value="font:15px serif" name[178,183] value[185,200]
    childNodes[4]: Text[203,204] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g style="    fill:#000; c\olor: #fff; /**/illegal-'declaration/*'; -webkit-blah: 123  ; -webkit-trolo: 'lolo'; illegal2*/"/>
    <g style="font:15px serif"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style='-webkit-blah:123;-webkit-trolo:"lolo"' color="#fff"/><g style="font:15px serif"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
