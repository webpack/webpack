## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,198] close[198,206|200,205] text[206,211] attr[217,222|224,227|223,224|227,228]" attr[229,235|237,240|236,237|240,241]" attr[242,247|249,257|248,249|257,258]" attr[259,264|266,288|265,266|288,289]" open[211,291|212,216|289,290]/ text[291,292] close[292,298|294,297] text[298,299] end=299
```

## parses: tree

```
Document[0,299]
  childNodes: Element[0,298] name="svg" name[1,4] content[72,292] startTag[0,72] endTag[292,298]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,206] name="style" name[78,83] content[84,198] startTag[77,84] endTag[198,206]
      childNodes: Text[84,198] value="\n        .red {\n            fill: red !important;\n        }\n        .blue {\n            fill: blue;\n        }\n    "
    childNodes[2]: Text[206,211] value="\n    "
    childNodes[3]: Element[211,291] name="rect" selfClosing name[212,216] content[291,291] startTag[211,291]
      attributes[0]: Attribute[217,228] name="width" value="100" name[217,222] value[224,227]
      attributes[1]: Attribute[229,241] name="height" value="100" name[229,235] value[237,240]
      attributes[2]: Attribute[242,258] name="class" value="blue red" name[242,247] value[249,257]
      attributes[3]: Attribute[259,289] name="style" value="fill:yellow !important" name[259,264] value[266,288]
    childNodes[4]: Text[291,292] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .red {
            fill: red !important;
        }
        .blue {
            fill: blue;
        }
    </style>
    <rect width="100" height="100" class="blue red" style="fill:yellow !important"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.red{fill:red!important}.blue{fill:blue}</style><rect class="blue red" height="100" style="fill:#ff0!important" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
