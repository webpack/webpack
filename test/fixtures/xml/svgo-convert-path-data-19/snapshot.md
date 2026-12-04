## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[73,82|84,141|83,84|141,142]" attr[143,147|149,156|148,149|156,157]" attr[158,164|166,170|165,166|170,171]" attr[172,184|186,188|185,186|188,189]" attr[190,203|205,223|204,205|223,224]" attr[225,226|228,255|227,228|255,256]" open[67,258|68,72|256,257]/ text[258,259] close[259,265|261,264] text[265,266] end=266
```

## parses: tree

```
Document[0,266]
  childNodes: Element[0,265] name="svg" name[1,4] content[62,259] startTag[0,62] endTag[259,265]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 500 500" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,258] name="path" selfClosing name[68,72] content[258,258] startTag[67,258]
      attributes[0]: Attribute[73,142] name="transform" value="translate(250, 250) scale(1.5, 1.5) translate(-250, -250)" name[73,82] value[84,141]
      attributes[1]: Attribute[143,157] name="fill" value="#7ED321" name[143,147] value[149,156]
      attributes[2]: Attribute[158,171] name="stroke" value="#000" name[158,164] value[166,170]
      attributes[3]: Attribute[172,189] name="stroke-width" value="15" name[172,184] value[186,188]
      attributes[4]: Attribute[190,224] name="vector-effect" value="non-scaling-stroke" name[190,203] value[205,223]
      attributes[5]: Attribute[225,256] name="d" value="M125 125h250v250h-250v-250z" name[225,226] value[228,255]
    childNodes[2]: Text[258,259] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
    <path transform="translate(250, 250) scale(1.5, 1.5) translate(-250, -250)" fill="#7ED321" stroke="#000" stroke-width="15" vector-effect="non-scaling-stroke" d="M125 125h250v250h-250v-250z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg"><path d="M125 125H375V375H125z" fill="#7ed321" stroke="#000" stroke-width="15" transform="translate(250 250) scale(1.5) translate(-250 -250)" vector-effect="non-scaling-stroke"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
