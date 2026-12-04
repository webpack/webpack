## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,76|58,59|76,77]" open[0,78|1,4] text[78,83] open[83,89|84,88] text[89,98] open[98,105|99,104] text[105,337] close[337,345|339,344] text[345,350] close[350,357|352,356] text[357,362] attr[368,373|375,378|374,375|378,379]" attr[380,386|388,391|387,388|391,392]" attr[393,398|400,404|399,400|404,405]" open[362,407|363,367|405,406]/ text[407,408] close[408,414|410,413] text[414,415] end=415
```

## parses: tree

```
Document[0,415]
  childNodes: Element[0,414] name="svg" name[1,4] content[78,408] startTag[0,78] endTag[408,414]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,77] name="viewBox" value="0 0 81.285 81.285" name[50,57] value[59,76]
    childNodes[0]: Text[78,83] value="\n    "
    childNodes[1]: Element[83,357] name="defs" name[84,88] content[89,350] startTag[83,89] endTag[350,357]
      childNodes[0]: Text[89,98] value="\n        "
      childNodes[1]: Element[98,345] name="style" name[99,104] content[105,337] startTag[98,105] endTag[337,345]
        childNodes: Text[105,337] value="\n            @media only screen\n            and (min-device-width: 320px)\n            and (max-device-width: 480px)\n            and (-webkit-min-device-pixel-ratio: 2) {\n\n                .blue { fill: blue; }\n\n            }\n        "
      childNodes[2]: Text[345,350] value="\n    "
    childNodes[2]: Text[357,362] value="\n    "
    childNodes[3]: Element[362,407] name="rect" selfClosing name[363,367] content[407,407] startTag[362,407]
      attributes[0]: Attribute[368,379] name="width" value="100" name[368,373] value[375,378]
      attributes[1]: Attribute[380,392] name="height" value="100" name[380,386] value[388,391]
      attributes[2]: Attribute[393,405] name="class" value="blue" name[393,398] value[400,404]
    childNodes[4]: Text[407,408] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81.285 81.285">
    <defs>
        <style>
            @media only screen
            and (min-device-width: 320px)
            and (max-device-width: 480px)
            and (-webkit-min-device-pixel-ratio: 2) {

                .blue { fill: blue; }

            }
        </style>
    </defs>
    <rect width="100" height="100" class="blue"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 81.285 81.285" xmlns="http://www.w3.org/2000/svg"><defs><style><![CDATA[@media only screen and (320px<=device-width<=480px) and (-webkit-min-device-pixel-ratio:2){.blue{fill:blue}}]]></style></defs><rect class="blue" height="100" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
