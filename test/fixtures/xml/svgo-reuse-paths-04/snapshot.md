## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[42,53|55,83|54,55|83,84]" attr[85,92|94,123|93,94|123,124]" open[0,125|1,4] text[125,128] open[128,134|129,133] close[134,141|136,140] text[141,144] attr[150,154|156,160|155,156|160,161]" attr[162,163|165,175|164,165|175,176]" open[144,178|145,149|176,177]/ text[178,181] attr[187,191|193,197|192,193|197,198]" attr[199,200|202,212|201,202|212,213]" open[181,215|182,186|213,214]/ text[215,218] attr[224,228|230,234|229,230|234,235]" attr[236,237|239,249|238,239|249,250]" open[218,252|219,223|250,251]/ text[252,253] close[253,259|255,258] text[259,260] end=260
```

## parses: tree

```
Document[0,260]
  childNodes: Element[0,259] name="svg" name[1,4] content[125,253] startTag[0,125] endTag[253,259]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[42,84] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[42,53] value[55,83]
    attributes[2]: Attribute[85,124] name="viewBox" value="-29.947 60.987 69.975 102.505" name[85,92] value[94,123]
    childNodes[0]: Text[125,128] value="\n  "
    childNodes[1]: Element[128,141] name="defs" name[129,133] content[134,134] startTag[128,134] endTag[134,141]
    childNodes[2]: Text[141,144] value="\n  "
    childNodes[3]: Element[144,178] name="path" selfClosing name[145,149] content[178,178] startTag[144,178]
      attributes[0]: Attribute[150,161] name="fill" value="#000" name[150,154] value[156,160]
      attributes[1]: Attribute[162,176] name="d" value="M0 0v1h.5Z" name[162,163] value[165,175]
    childNodes[4]: Text[178,181] value="\n  "
    childNodes[5]: Element[181,215] name="path" selfClosing name[182,186] content[215,215] startTag[181,215]
      attributes[0]: Attribute[187,198] name="fill" value="#000" name[187,191] value[193,197]
      attributes[1]: Attribute[199,213] name="d" value="M0 0v1h.5Z" name[199,200] value[202,212]
    childNodes[6]: Text[215,218] value="\n  "
    childNodes[7]: Element[218,252] name="path" selfClosing name[219,223] content[252,252] startTag[218,252]
      attributes[0]: Attribute[224,235] name="fill" value="#000" name[224,228] value[230,234]
      attributes[1]: Attribute[236,250] name="d" value="M0 0v1h.5Z" name[236,237] value[239,249]
    childNodes[8]: Text[252,253] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-29.947 60.987 69.975 102.505">
  <defs/>
  <path fill="#000" d="M0 0v1h.5Z"/>
  <path fill="#000" d="M0 0v1h.5Z"/>
  <path fill="#000" d="M0 0v1h.5Z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="-29.947 60.987 69.975 102.505" xmlns="http://www.w3.org/2000/svg"><path d="M0 0v1h.5"/><path d="M0 0v1h.5"/><path d="M0 0v1h.5"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
