## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,42|44,48|43,44|48,49]" attr[50,57|59,76|58,59|76,77]" open[0,78|1,4] text[78,79] comment[79,151|83,148|79,83]<!-- text[151,156] open[156,163|157,162] text[163,293] close[293,301|295,300] text[301,307] attr[313,318|320,325|319,320|325,326]" open[307,328|308,312|326,327]/ text[328,329] close[329,335|331,334] text[335,336] end=336
```

## parses: tree

```
Document[0,336]
  childNodes: Element[0,335] name="svg" name[1,4] content[78,329] startTag[0,78] endTag[329,335]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,49] name="id" value="dark" name[40,42] value[44,48]
    attributes[2]: Attribute[50,77] name="viewBox" value="0 0 258.12 225.88" name[50,57] value[59,76]
    childNodes[0]: Text[78,79] value="\n"
    childNodes[1]: Comment[79,151] value=" for https://github.com/svg/svgo/pull/592#issuecomment-266327016 "
    childNodes[2]: Text[151,156] value="\n    "
    childNodes[3]: Element[156,301] name="style" name[157,162] content[163,293] startTag[156,163] endTag[293,301]
      childNodes: Text[163,293] value="\n        .cls-7 {\n            only-cls-7: 1;\n        }\n        .cls-7,\n        .cls-8 {\n            cls-7-and-8: 1;\n        }\n    "
    childNodes[4]: Text[301,307] value="\n\n    "
    childNodes[5]: Element[307,328] name="path" selfClosing name[308,312] content[328,328] startTag[307,328]
      attributes: Attribute[313,326] name="class" value="cls-7" name[313,318] value[320,325]
    childNodes[6]: Text[328,329] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" id="dark" viewBox="0 0 258.12 225.88">

    <style>
        .cls-7 {
            only-cls-7: 1;
        }
        .cls-7,
        .cls-8 {
            cls-7-and-8: 1;
        }
    </style>

    <path class="cls-7"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="dark" viewBox="0 0 258.12 225.88" xmlns="http://www.w3.org/2000/svg"><style>.cls-7{only-cls-7:1}.cls-7,.cls-8{cls-7-and-8:1}</style><path class="cls-7"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
