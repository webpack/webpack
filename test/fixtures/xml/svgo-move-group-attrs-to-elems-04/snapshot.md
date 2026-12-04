## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,69|58,59|69,70]" open[45,71|46,47] text[71,80] open[80,83|81,82] text[83,96] attr[99,108|110,118|109,110|118,119]" open[96,120|97,98] text[120,137] attr[143,144|146,157|145,146|157,158]" open[137,160|138,142|158,159]/ text[160,177] attr[183,184|186,198|185,186|198,199]" open[177,201|178,182|199,200]/ text[201,214] close[214,218|216,217] text[218,227] close[227,231|229,230] text[231,240] attr[246,247|249,261|248,249|261,262]" open[240,264|241,245|262,263]/ text[264,269] close[269,273|271,272] text[273,274] close[274,280|276,279] text[280,281] end=281
```

## parses: tree

```
Document[0,281]
  childNodes: Element[0,280] name="svg" name[1,4] content[40,274] startTag[0,40] endTag[274,280]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,273] name="g" name[46,47] content[71,269] startTag[45,71] endTag[269,273]
      attributes: Attribute[48,70] name="transform" value="rotate(30)" name[48,57] value[59,69]
      childNodes[0]: Text[71,80] value="\n        "
      childNodes[1]: Element[80,231] name="g" name[81,82] content[83,227] startTag[80,83] endTag[227,231]
        childNodes[0]: Text[83,96] value="\n            "
        childNodes[1]: Element[96,218] name="g" name[97,98] content[120,214] startTag[96,120] endTag[214,218]
          attributes: Attribute[99,119] name="transform" value="scale(2)" name[99,108] value[110,118]
          childNodes[0]: Text[120,137] value="\n                "
          childNodes[1]: Element[137,160] name="path" selfClosing name[138,142] content[160,160] startTag[137,160]
            attributes: Attribute[143,158] name="d" value="M0,0 L10,20" name[143,144] value[146,157]
          childNodes[2]: Text[160,177] value="\n                "
          childNodes[3]: Element[177,201] name="path" selfClosing name[178,182] content[201,201] startTag[177,201]
            attributes: Attribute[183,199] name="d" value="M0,10 L20,30" name[183,184] value[186,198]
          childNodes[4]: Text[201,214] value="\n            "
        childNodes[2]: Text[218,227] value="\n        "
      childNodes[2]: Text[231,240] value="\n        "
      childNodes[3]: Element[240,264] name="path" selfClosing name[241,245] content[264,264] startTag[240,264]
        attributes: Attribute[246,262] name="d" value="M0,10 L20,30" name[246,247] value[249,261]
      childNodes[4]: Text[264,269] value="\n    "
    childNodes[2]: Text[273,274] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(30)">
        <g>
            <g transform="scale(2)">
                <path d="M0,0 L10,20"/>
                <path d="M0,10 L20,30"/>
            </g>
        </g>
        <path d="M0,10 L20,30"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="rotate(30)"><g transform="scale(2)"><path d="M0 0"/><path d="M0 10"/></g><path d="M0 10"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
