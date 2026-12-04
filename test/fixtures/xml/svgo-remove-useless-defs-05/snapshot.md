## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,55|57,64|56,57|64,65]" attr[66,71|73,75|72,73|75,76]" attr[77,83|85,87|84,85|87,88]" open[45,90|46,50|88,89]/ text[90,95] open[95,98|96,97] text[98,107] attr[123,125|127,128|126,127|128,129]" open[107,130|108,122] text[130,143] attr[149,155|157,159|156,157|159,160]" attr[161,171|173,177|172,173|177,178]" open[143,181|144,148|179,180]/ text[181,190] close[190,207|192,206] text[207,212] close[212,216|214,215] text[216,217] close[217,223|219,222] text[223,224] end=224
```

## parses: tree

```
Document[0,224]
  childNodes: Element[0,223] name="svg" name[1,4] content[40,217] startTag[0,40] endTag[217,223]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,90] name="rect" selfClosing name[46,50] content[90,90] startTag[45,90]
      attributes[0]: Attribute[51,65] name="fill" value="url(#a)" name[51,55] value[57,64]
      attributes[1]: Attribute[66,76] name="width" value="64" name[66,71] value[73,75]
      attributes[2]: Attribute[77,88] name="height" value="64" name[77,83] value[85,87]
    childNodes[2]: Text[90,95] value="\n    "
    childNodes[3]: Element[95,216] name="g" name[96,97] content[98,212] startTag[95,98] endTag[212,216]
      childNodes[0]: Text[98,107] value="\n        "
      childNodes[1]: Element[107,207] name="linearGradient" name[108,122] content[130,190] startTag[107,130] endTag[190,207]
        attributes: Attribute[123,129] name="id" value="a" name[123,125] value[127,128]
        childNodes[0]: Text[130,143] value="\n            "
        childNodes[1]: Element[143,181] name="stop" selfClosing name[144,148] content[181,181] startTag[143,181]
          attributes[0]: Attribute[149,160] name="offset" value="5%" name[149,155] value[157,159]
          attributes[1]: Attribute[161,178] name="stop-color" value="gold" name[161,171] value[173,177]
        childNodes[2]: Text[181,190] value="\n        "
      childNodes[2]: Text[207,212] value="\n    "
    childNodes[4]: Text[216,217] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="url(#a)" width="64" height="64"/>
    <g>
        <linearGradient id="a">
            <stop offset="5%" stop-color="gold"/>
        </linearGradient>
    </g>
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
