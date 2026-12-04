## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,64|48,49|64,65]" open[0,66|1,4] text[66,69] open[69,76|70,75] text[76,201] close[201,209|203,208] text[209,212] attr[218,219|221,221|220,221|221,222]" open[212,224|213,217|222,223]/ text[224,225] close[225,231|227,230] text[231,232] end=232
```

## parses: tree

```
Document[0,232]
  childNodes: Element[0,231] name="svg" name[1,4] content[66,225] startTag[0,66] endTag[225,231]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,65] name="viewBox" value="0 0 113.9 130.4" name[40,47] value[49,64]
    childNodes[0]: Text[66,69] value="\n  "
    childNodes[1]: Element[69,209] name="style" name[70,75] content[76,201] startTag[69,76] endTag[201,209]
      childNodes: Text[76,201] value="\n  .st1{fill:#453624;stroke:#453624;stroke-width:0.7495;stroke-miterlimit:10;}\n  .st2{fill:#FFFFFF;}\n  .st3{fill:#FCBF2A;}\n  "
    childNodes[2]: Text[209,212] value="\n  "
    childNodes[3]: Element[212,224] name="path" selfClosing name[213,217] content[224,224] startTag[212,224]
      attributes: Attribute[218,222] name="d" name[218,219] value[221,221]
    childNodes[4]: Text[224,225] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 113.9 130.4">
  <style>
  .st1{fill:#453624;stroke:#453624;stroke-width:0.7495;stroke-miterlimit:10;}
  .st2{fill:#FFFFFF;}
  .st3{fill:#FCBF2A;}
  </style>
  <path d=""/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 113.9 130.4" xmlns="http://www.w3.org/2000/svg"><style>.st1{fill:#453624;stroke:#453624;stroke-width:.7495;stroke-miterlimit:10}.st2{fill:#fff}.st3{fill:#fcbf2a}</style><path/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
