## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[73,74|76,91|75,76|91,92]" attr[93,97|99,103|98,99|103,104]" attr[105,111|113,116|112,113|116,117]" open[67,119|68,72|117,118]/ text[119,124] attr[130,131|133,175|132,133|175,176]" attr[177,181|183,187|182,183|187,188]" attr[189,195|197,201|196,197|201,202]" open[124,204|125,129|202,203]/ text[204,209] attr[215,216|218,257|217,218|257,258]" attr[259,263|265,269|264,265|269,270]" attr[271,277|279,283|278,279|283,284]" open[209,286|210,214|284,285]/ text[286,287] close[287,293|289,292] text[293,294] end=294
```

## parses: tree

```
Document[0,294]
  childNodes: Element[0,293] name="svg" name[1,4] content[62,287] startTag[0,62] endTag[287,293]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 128 128" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,119] name="path" selfClosing name[68,72] content[119,119] startTag[67,119]
      attributes[0]: Attribute[73,92] name="d" value="M0 0h128v128H0z" name[73,74] value[76,91]
      attributes[1]: Attribute[93,104] name="fill" value="none" name[93,97] value[99,103]
      attributes[2]: Attribute[105,117] name="stroke" value="red" name[105,111] value[113,116]
    childNodes[2]: Text[119,124] value="\n    "
    childNodes[3]: Element[124,204] name="path" selfClosing name[125,129] content[204,204] startTag[124,204]
      attributes[0]: Attribute[130,176] name="d" value="M10.14 51.5c4.07 1.56 7.52 4.47 7.37 11.16" name[130,131] value[133,175]
      attributes[1]: Attribute[177,188] name="fill" value="none" name[177,181] value[183,187]
      attributes[2]: Attribute[189,202] name="stroke" value="#00f" name[189,195] value[197,201]
    childNodes[4]: Text[204,209] value="\n    "
    childNodes[5]: Element[209,286] name="path" selfClosing name[210,214] content[286,286] startTag[209,286]
      attributes[0]: Attribute[215,258] name="d" value="M100 200c4.07 1.56 7.52 4.47 7.37 11.16" name[215,216] value[218,257]
      attributes[1]: Attribute[259,270] name="fill" value="none" name[259,263] value[265,269]
      attributes[2]: Attribute[271,284] name="stroke" value="#00f" name[271,277] value[279,283]
    childNodes[6]: Text[286,287] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path d="M0 0h128v128H0z" fill="none" stroke="red"/>
    <path d="M10.14 51.5c4.07 1.56 7.52 4.47 7.37 11.16" fill="none" stroke="#00f"/>
    <path d="M100 200c4.07 1.56 7.52 4.47 7.37 11.16" fill="none" stroke="#00f"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h128v128H0z" fill="none" stroke="red"/><path d="M10.14 51.5c4.07 1.56 7.52 4.47 7.37 11.16" fill="none" stroke="#00f"/><path d="M100 200c4.07 1.56 7.52 4.47 7.37 11.16" fill="none" stroke="#00f"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
