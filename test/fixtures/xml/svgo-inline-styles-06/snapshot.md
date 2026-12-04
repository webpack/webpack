## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,187] close[187,195|189,194] text[195,200] attr[206,211|213,216|212,213|216,217]" attr[218,224|226,229|225,226|229,230]" attr[231,236|238,246|237,238|246,247]" open[200,249|201,205|247,248]/ text[249,254] attr[260,265|267,270|266,267|270,271]" attr[272,278|280,283|279,280|283,284]" attr[285,290|292,300|291,292|300,301]" open[254,303|255,259|301,302]/ text[303,304] close[304,310|306,309] text[310,311] end=311
```

## parses: tree

```
Document[0,311]
  childNodes: Element[0,310] name="svg" name[1,4] content[72,304] startTag[0,72] endTag[304,310]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,195] name="style" name[78,83] content[84,187] startTag[77,84] endTag[187,195]
      childNodes: Text[84,187] value="\n        .red {\n            fill: red;\n        }\n        .blue {\n            fill: blue;\n        }\n    "
    childNodes[2]: Text[195,200] value="\n    "
    childNodes[3]: Element[200,249] name="rect" selfClosing name[201,205] content[249,249] startTag[200,249]
      attributes[0]: Attribute[206,217] name="width" value="100" name[206,211] value[213,216]
      attributes[1]: Attribute[218,230] name="height" value="100" name[218,224] value[226,229]
      attributes[2]: Attribute[231,247] name="class" value="red blue" name[231,236] value[238,246]
    childNodes[4]: Text[249,254] value="\n    "
    childNodes[5]: Element[254,303] name="rect" selfClosing name[255,259] content[303,303] startTag[254,303]
      attributes[0]: Attribute[260,271] name="width" value="100" name[260,265] value[267,270]
      attributes[1]: Attribute[272,284] name="height" value="100" name[272,278] value[280,283]
      attributes[2]: Attribute[285,301] name="class" value="blue red" name[285,290] value[292,300]
    childNodes[6]: Text[303,304] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .red {
            fill: red;
        }
        .blue {
            fill: blue;
        }
    </style>
    <rect width="100" height="100" class="red blue"/>
    <rect width="100" height="100" class="blue red"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.red{fill:red}.blue{fill:blue}</style><rect class="red blue" height="100" width="100"/><rect class="blue red" height="100" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
