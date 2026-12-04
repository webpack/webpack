## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,64|48,49|64,65]" open[0,66|1,4] text[66,71] attr[77,78|80,81|79,80|81,82]" attr[83,84|86,88|85,86|88,89]" attr[90,95|97,98|96,97|98,99]" attr[100,106|108,109|107,108|109,110]" attr[111,115|117,120|116,117|120,121]" attr[122,131|133,160|132,133|160,161]" open[71,163|72,76|161,162]/ text[163,164] close[164,170|166,169] text[170,171] end=171
```

## parses: tree

```
Document[0,171]
  childNodes: Element[0,170] name="svg" name[1,4] content[66,164] startTag[0,66] endTag[164,170]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,65] name="viewBox" value="-10 -10 100 150" name[40,47] value[49,64]
    childNodes[0]: Text[66,71] value="\n    "
    childNodes[1]: Element[71,163] name="rect" selfClosing name[72,76] content[163,163] startTag[71,163]
      attributes[0]: Attribute[77,82] name="x" value="0" name[77,78] value[80,81]
      attributes[1]: Attribute[83,89] name="y" value="10" name[83,84] value[86,88]
      attributes[2]: Attribute[90,99] name="width" value="5" name[90,95] value[97,98]
      attributes[3]: Attribute[100,110] name="height" value="8" name[100,106] value[108,109]
      attributes[4]: Attribute[111,121] name="fill" value="red" name[111,115] value[117,120]
      attributes[5]: Attribute[122,161] name="transform" value="translate(5,70) scale(.4 0)" name[122,131] value[133,160]
    childNodes[2]: Text[163,164] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 100 150">
    <rect x="0" y="10" width="5" height="8" fill="red" transform="translate(5,70) scale(.4 0)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="-10 -10 100 150" xmlns="http://www.w3.org/2000/svg"><path d="M0 10h5v8h-5" fill="red" transform="translate(5,70) scale(.4 0)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
