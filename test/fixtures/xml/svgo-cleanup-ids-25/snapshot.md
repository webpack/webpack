## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,56|48,49|56,57]" open[0,58|1,4] text[58,61] open[61,67|62,66] text[67,72] attr[78,80|82,84|81,82|84,85]" attr[86,87|89,97|88,89|97,98]" attr[99,105|107,112|106,107|112,113]" open[72,115|73,77|113,114]/ text[115,118] close[118,125|120,124] text[125,128] attr[133,137|139,158|138,139|158,159]" open[128,161|129,132|159,160]/ text[161,162] close[162,168|164,167] text[168,169] end=169
```

## parses: tree

```
Document[0,169]
  childNodes: Element[0,168] name="svg" name[1,4] content[58,162] startTag[0,58] endTag[162,168]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,57] name="viewBox" value="0 0 9 9" name[40,47] value[49,56]
    childNodes[0]: Text[58,61] value="\n  "
    childNodes[1]: Element[61,125] name="defs" name[62,66] content[67,118] startTag[61,67] endTag[118,125]
      childNodes[0]: Text[67,72] value="\n    "
      childNodes[1]: Element[72,115] name="path" selfClosing name[73,77] content[115,115] startTag[72,115]
        attributes[0]: Attribute[78,85] name="id" value="人口" name[78,80] value[82,84]
        attributes[1]: Attribute[86,98] name="d" value="M1 1l2 2" name[86,87] value[89,97]
        attributes[2]: Attribute[99,113] name="stroke" value="black" name[99,105] value[107,112]
      childNodes[2]: Text[115,118] value="\n  "
    childNodes[2]: Text[125,128] value="\n  "
    childNodes[3]: Element[128,161] name="use" selfClosing name[129,132] content[161,161] startTag[128,161]
      attributes: Attribute[133,159] name="href" value="#%E4%BA%BA%E5%8F%A3" name[133,137] value[139,158]
    childNodes[4]: Text[161,162] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9">
  <defs>
    <path id="人口" d="M1 1l2 2" stroke="black"/>
  </defs>
  <use href="#%E4%BA%BA%E5%8F%A3"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1 1l2 2" id="人口" stroke="#000"/></defs><use href="#%E4%BA%BA%E5%8F%A3"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
