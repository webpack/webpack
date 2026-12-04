## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] attr[91,100|102,119|101,102|119,120]" open[88,121|89,90] text[121,130] attr[136,138|140,141|139,140|141,142]" attr[143,152|154,163|153,154|163,164]" attr[165,166|168,179|167,168|179,180]" open[130,182|131,135|180,181]/ text[182,187] close[187,191|189,190] text[191,196] attr[201,211|213,215|212,213|215,216]" attr[217,226|228,243|227,228|243,244]" open[196,246|197,200|244,245]/ text[246,247] close[247,253|249,252] text[253,254] end=254
```

## parses: tree

```
Document[0,254]
  childNodes: Element[0,253] name="svg" name[1,4] content[83,247] startTag[0,83] endTag[247,253]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,191] name="g" name[89,90] content[121,187] startTag[88,121] endTag[187,191]
      attributes: Attribute[91,120] name="transform" value="translate(0 -140)" name[91,100] value[102,119]
      childNodes[0]: Text[121,130] value="\n        "
      childNodes[1]: Element[130,182] name="path" selfClosing name[131,135] content[182,182] startTag[130,182]
        attributes[0]: Attribute[136,142] name="id" value="c" name[136,138] value[140,141]
        attributes[1]: Attribute[143,164] name="transform" value="scale(.5)" name[143,152] value[154,163]
        attributes[2]: Attribute[165,180] name="d" value="M0,0 L10,20" name[165,166] value[168,179]
      childNodes[2]: Text[182,187] value="\n    "
    childNodes[2]: Text[191,196] value="\n    "
    childNodes[3]: Element[196,246] name="use" selfClosing name[197,200] content[246,246] startTag[196,246]
      attributes[0]: Attribute[201,216] name="xlink:href" value="#c" name[201,211] value[213,215]
      attributes[1]: Attribute[217,244] name="transform" value="translate(-140)" name[217,226] value[228,243]
    childNodes[4]: Text[246,247] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g transform="translate(0 -140)">
        <path id="c" transform="scale(.5)" d="M0,0 L10,20"/>
    </g>
    <use xlink:href="#c" transform="translate(-140)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g transform="translate(0 -140)"><path transform="scale(.5)" d="M0 0l10 20" id="c"/></g><use transform="translate(-140)" xlink:href="#c"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
