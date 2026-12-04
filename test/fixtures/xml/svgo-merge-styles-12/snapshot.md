## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,75] open[75,90|76,89] text[90,95] open[95,102|96,101] text[102,136] close[136,144|138,143] text[144,147] close[147,163|149,162] text[163,166] open[166,173|167,172] text[173,200] close[200,208|202,207] text[208,209] close[209,215|211,214] text[215,216] end=216
```

## parses: tree

```
Document[0,216]
  childNodes: Element[0,215] name="svg" name[1,4] content[72,209] startTag[0,72] endTag[209,215]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,75] value="\n  "
    childNodes[1]: Element[75,163] name="foreignObject" name[76,89] content[90,147] startTag[75,90] endTag[147,163]
      childNodes[0]: Text[90,95] value="\n    "
      childNodes[1]: Element[95,144] name="style" name[96,101] content[102,136] startTag[95,102] endTag[136,144]
        childNodes: Text[102,136] value="\n      .st0 { fill: yellow; }\n    "
      childNodes[2]: Text[144,147] value="\n  "
    childNodes[2]: Text[163,166] value="\n  "
    childNodes[3]: Element[166,208] name="style" name[167,172] content[173,200] startTag[166,173] endTag[200,208]
      childNodes: Text[173,200] value="\n    .st1 { fill: red; }\n  "
    childNodes[4]: Text[208,209] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <foreignObject>
    <style>
      .st0 { fill: yellow; }
    </style>
  </foreignObject>
  <style>
    .st1 { fill: red; }
  </style>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><foreignObject>
    <style>.st0{fill:#ff0}</style>
  </foreignObject><style>.st1{fill:red}</style></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
