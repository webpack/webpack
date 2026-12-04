## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,67|58,59|67,68]" open[45,69|46,47] text[69,78] attr[84,93|95,105|94,95|105,106]" attr[107,108|110,121|109,110|121,122]" open[78,124|79,83|122,123]/ text[124,133] attr[139,148|150,167|149,150|167,168]" attr[169,170|172,184|171,172|184,185]" open[133,187|134,138|185,186]/ text[187,192] close[192,196|194,195] text[196,197] close[197,203|199,202] text[203,204] end=204
```

## parses: tree

```
Document[0,204]
  childNodes: Element[0,203] name="svg" name[1,4] content[40,197] startTag[0,40] endTag[197,203]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,196] name="g" name[46,47] content[69,192] startTag[45,69] endTag[192,196]
      attributes: Attribute[48,68] name="transform" value="scale(2)" name[48,57] value[59,67]
      childNodes[0]: Text[69,78] value="\n        "
      childNodes[1]: Element[78,124] name="path" selfClosing name[79,83] content[124,124] startTag[78,124]
        attributes[0]: Attribute[84,106] name="transform" value="rotate(45)" name[84,93] value[95,105]
        attributes[1]: Attribute[107,122] name="d" value="M0,0 L10,20" name[107,108] value[110,121]
      childNodes[2]: Text[124,133] value="\n        "
      childNodes[3]: Element[133,187] name="path" selfClosing name[134,138] content[187,187] startTag[133,187]
        attributes[0]: Attribute[139,168] name="transform" value="translate(10, 20)" name[139,148] value[150,167]
        attributes[1]: Attribute[169,185] name="d" value="M0,10 L20,30" name[169,170] value[172,184]
      childNodes[4]: Text[187,192] value="\n    "
    childNodes[2]: Text[196,197] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="scale(2)">
        <path transform="rotate(45)" d="M0,0 L10,20"/>
        <path transform="translate(10, 20)" d="M0,10 L20,30"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)"><path transform="rotate(45)" d="M0 0"/><path transform="translate(10 20)" d="M0 10"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
