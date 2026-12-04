## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,55|57,76|56,57|76,77]" attr[78,85|87,98|86,87|98,99]" attr[100,107|109,112|108,109|112,113]" open[0,114|1,4] text[114,117] open[117,125|118,124] text[125,146] close[146,155|148,154] text[155,158] open[158,176|159,175] text[176,218] close[218,237|220,236] text[237,238] close[238,244|240,243] text[244,245] end=245
```

## parses: tree

```
Document[0,245]
  childNodes: Element[0,244] name="svg" name[1,4] content[114,238] startTag[0,114] endTag[238,244]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,77] name="xmlns:filmmaker" value="http://teaparty.diy" name[40,55] value[57,76]
    attributes[2]: Attribute[78,99] name="viewBox" value="0 0 100 100" name[78,85] value[87,98]
    attributes[3]: Attribute[100,113] name="version" value="1.1" name[100,107] value[109,112]
    childNodes[0]: Text[114,117] value="\n  "
    childNodes[1]: Element[117,155] name="script" name[118,124] content[125,146] startTag[117,125] endTag[146,155]
      childNodes: Text[125,146] value="\n    alert('uwu');\n  "
    childNodes[2]: Text[155,158] value="\n  "
    childNodes[3]: Element[158,237] name="filmmaker:script" name[159,175] content[176,218] startTag[158,176] endTag[218,237]
      childNodes: Text[176,218] value="\n    This is not executable JavaScript!\n  "
    childNodes[4]: Text[237,238] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:filmmaker="http://teaparty.diy" viewBox="0 0 100 100" version="1.1">
  <script>
    alert('uwu');
  </script>
  <filmmaker:script>
    This is not executable JavaScript!
  </filmmaker:script>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:filmmaker="http://teaparty.diy"><script>
    alert('uwu');
  </script><filmmaker:script>
    This is not executable JavaScript!
  </filmmaker:script></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
