## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,187] close[187,195|189,194] text[195,200] attr[206,211|213,216|212,213|216,217]" attr[218,224|226,229|225,226|229,230]" attr[231,236|238,245|237,238|245,246]" attr[247,252|254,266|253,254|266,267]" open[200,269|201,205|267,268]/ text[269,270] close[270,276|272,275] text[276,277] end=277
```

## parses: tree

```
Document[0,277]
  childNodes: Element[0,276] name="svg" name[1,4] content[72,270] startTag[0,72] endTag[270,276]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,195] name="style" name[78,83] content[84,187] startTag[77,84] endTag[187,195]
      childNodes: Text[84,187] value="\n        .st1 {\n            fill: red;\n        }\n        .st0 {\n            color: blue;\n        }\n    "
    childNodes[2]: Text[195,200] value="\n    "
    childNodes[3]: Element[200,269] name="rect" selfClosing name[201,205] content[269,269] startTag[200,269]
      attributes[0]: Attribute[206,217] name="width" value="100" name[206,211] value[213,216]
      attributes[1]: Attribute[218,230] name="height" value="100" name[218,224] value[226,229]
      attributes[2]: Attribute[231,246] name="class" value="st0 st1" name[231,236] value[238,245]
      attributes[3]: Attribute[247,267] name="style" value="color:yellow" name[247,252] value[254,266]
    childNodes[4]: Text[269,270] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st1 {
            fill: red;
        }
        .st0 {
            color: blue;
        }
    </style>
    <rect width="100" height="100" class="st0 st1" style="color:yellow"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st1{fill:red}.st0{color:blue}</style><rect class="st0 st1" height="100" style="color:#ff0" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
