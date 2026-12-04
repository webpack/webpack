## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] open[67,74|68,73] text[74,133] close[133,141|135,140] text[141,146] attr[152,153|155,157|154,155|157,158]" attr[159,160|162,164|161,162|164,165]" attr[166,177|179,185|178,179|185,186]" attr[187,191|193,206|192,193|206,207]" open[146,208|147,151] text[208,211] close[211,218|213,217] text[218,219] close[219,225|221,224] text[225,226] end=226
```

## parses: tree

```
Document[0,226]
  childNodes: Element[0,225] name="svg" name[1,4] content[62,219] startTag[0,62] endTag[219,225]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,141] name="style" name[68,73] content[74,133] startTag[67,74] endTag[133,141]
      childNodes: Text[74,133] value="\n        :root {\n            --cssVar: pink;\n        }\n    "
    childNodes[2]: Text[141,146] value="\n    "
    childNodes[3]: Element[146,218] name="text" name[147,151] content[208,211] startTag[146,208] endTag[211,218]
      attributes[0]: Attribute[152,158] name="x" value="50" name[152,153] value[155,157]
      attributes[1]: Attribute[159,165] name="y" value="50" name[159,160] value[162,164]
      attributes[2]: Attribute[166,186] name="text-anchor" value="middle" name[166,177] value[179,185]
      attributes[3]: Attribute[187,207] name="fill" value="var(--cssVar)" name[187,191] value[193,206]
      childNodes: Text[208,211] value="•ᴗ•"
    childNodes[4]: Text[218,219] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        :root {
            --cssVar: pink;
        }
    </style>
    <text x="50" y="50" text-anchor="middle" fill="var(--cssVar)">•ᴗ•</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>:root{--cssVar:pink}</style><text fill="var(--cssVar)" text-anchor="middle" x="50" y="50">•ᴗ•</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
