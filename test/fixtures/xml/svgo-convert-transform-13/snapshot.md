## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,64|48,49|64,65]" open[0,66|1,4] text[66,71] attr[77,78|80,81|79,80|81,82]" attr[83,84|86,87|85,86|87,88]" attr[89,94|96,98|95,96|98,99]" attr[100,106|108,110|107,108|110,111]" attr[112,121|123,167|122,123|167,168]" open[71,170|72,76|168,169]/ text[170,175] attr[181,182|184,187|183,184|187,188]" attr[189,190|192,195|191,192|195,196]" attr[197,202|204,206|203,204|206,207]" attr[208,214|216,218|215,216|218,219]" attr[220,229|231,275|230,231|275,276]" open[175,278|176,180|276,277]/ text[278,279] close[279,285|281,284] text[285,286] end=286
```

## parses: tree

```
Document[0,286]
  childNodes: Element[0,285] name="svg" name[1,4] content[66,279] startTag[0,66] endTag[279,285]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,65] name="viewBox" value="-50 -50 100 100" name[40,47] value[49,64]
    childNodes[0]: Text[66,71] value="\n    "
    childNodes[1]: Element[71,170] name="rect" selfClosing name[72,76] content[170,170] startTag[71,170]
      attributes[0]: Attribute[77,82] name="x" value="0" name[77,78] value[80,81]
      attributes[1]: Attribute[83,88] name="y" value="0" name[83,84] value[86,87]
      attributes[2]: Attribute[89,99] name="width" value="10" name[89,94] value[96,98]
      attributes[3]: Attribute[100,111] name="height" value="20" name[100,106] value[108,110]
      attributes[4]: Attribute[112,168] name="transform" value="matrix(1.93185,0.51764,-0.25882,0.96593,0,0)" name[112,121] value[123,167]
    childNodes[2]: Text[170,175] value="\n    "
    childNodes[3]: Element[175,278] name="rect" selfClosing name[176,180] content[278,278] startTag[175,278]
      attributes[0]: Attribute[181,188] name="x" value="-20" name[181,182] value[184,187]
      attributes[1]: Attribute[189,196] name="y" value="-20" name[189,190] value[192,195]
      attributes[2]: Attribute[197,207] name="width" value="10" name[197,202] value[204,206]
      attributes[3]: Attribute[208,219] name="height" value="20" name[208,214] value[216,218]
      attributes[4]: Attribute[220,276] name="transform" value="matrix(0.85606,0.66883,-0.25882,0.96593,0,0)" name[220,229] value[231,275]
    childNodes[4]: Text[278,279] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100">
    <rect x="0" y="0" width="10" height="20" transform="matrix(1.93185,0.51764,-0.25882,0.96593,0,0)"/>
    <rect x="-20" y="-20" width="10" height="20" transform="matrix(0.85606,0.66883,-0.25882,0.96593,0,0)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="-50 -50 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H10V20H0" transform="matrix(1.93185 .51764 -.25882 .96593 0 0)"/><path d="M-20-20h10v20h-10" transform="matrix(.85606 .66883 -.25882 .96593 0 0)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
