## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,55|57,64|56,57|64,65]" attr[66,71|73,75|72,73|75,76]" attr[77,83|85,87|84,85|87,88]" open[45,90|46,50|88,89]/ text[90,95] open[95,103|96,102] text[103,112] attr[128,130|132,133|131,132|133,134]" open[112,135|113,127] text[135,148] attr[154,160|162,164|161,162|164,165]" attr[166,176|178,182|177,178|182,183]" open[148,186|149,153|184,185]/ text[186,195] close[195,212|197,211] text[212,217] close[217,226|219,225] text[226,227] close[227,233|229,232] text[233,234] end=234
```

## parses: tree

```
Document[0,234]
  childNodes: Element[0,233] name="svg" name[1,4] content[40,227] startTag[0,40] endTag[227,233]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,90] name="rect" selfClosing name[46,50] content[90,90] startTag[45,90]
      attributes[0]: Attribute[51,65] name="fill" value="url(#a)" name[51,55] value[57,64]
      attributes[1]: Attribute[66,76] name="width" value="64" name[66,71] value[73,75]
      attributes[2]: Attribute[77,88] name="height" value="64" name[77,83] value[85,87]
    childNodes[2]: Text[90,95] value="\n    "
    childNodes[3]: Element[95,226] name="symbol" name[96,102] content[103,217] startTag[95,103] endTag[217,226]
      childNodes[0]: Text[103,112] value="\n        "
      childNodes[1]: Element[112,212] name="linearGradient" name[113,127] content[135,195] startTag[112,135] endTag[195,212]
        attributes: Attribute[128,134] name="id" value="a" name[128,130] value[132,133]
        childNodes[0]: Text[135,148] value="\n            "
        childNodes[1]: Element[148,186] name="stop" selfClosing name[149,153] content[186,186] startTag[148,186]
          attributes[0]: Attribute[154,165] name="offset" value="5%" name[154,160] value[162,164]
          attributes[1]: Attribute[166,183] name="stop-color" value="gold" name[166,176] value[178,182]
        childNodes[2]: Text[186,195] value="\n        "
      childNodes[2]: Text[212,217] value="\n    "
    childNodes[4]: Text[226,227] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="url(#a)" width="64" height="64"/>
    <symbol>
        <linearGradient id="a">
            <stop offset="5%" stop-color="gold"/>
        </linearGradient>
    </symbol>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0H64V64H0" fill="gold"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
