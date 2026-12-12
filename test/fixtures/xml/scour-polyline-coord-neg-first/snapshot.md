## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,40] attr[45,50|52,78|51,52|78,79]" open[40,80|41,44] text[80,83] attr[93,99|101,143|100,101|143,144]" open[83,147|84,92|145,146]/ text[147,149] close[149,155|151,154] text[155,157] end=157
```

## parses: tree

```
Document[0,157]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version='1.0' encoding='utf-8'"
  childNodes[1]: Element[40,155] name="svg" name[41,44] content[80,149] startTag[40,80] endTag[149,155]
    attributes: Attribute[45,79] name="xmlns" value="http://www.w3.org/2000/svg" name[45,50] value[52,78]
    childNodes[0]: Text[80,83] value="\n "
    childNodes[1]: Element[83,147] name="polyline" selfClosing name[84,92] content[147,147] startTag[83,147]
      attributes: Attribute[93,144] name="points" value="-100,-100,100-100,100-100-100,-100-100,200" name[93,99] value[101,143]
    childNodes[2]: Text[147,149] value="\n"
```

## prints {"mode":"beautify"}: code

```
"<?xml version='1.0' encoding='utf-8'?><svg xmlns=\"http://www.w3.org/2000/svg\">\r\n <polyline points=\"-100,-100,100-100,100-100-100,-100-100,200\"/>\r\n</svg>"
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <polyline points="-100,-100,100-100,100-100-100,-100-100,200"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><polyline points="-100,-100,100-100,100-100-100,-100-100,200"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <polyline points="-100,-100,100-100,100-100-100,-100-100,200"/>
</svg>
```

## prints {"mode":"copy"}: code

```
"<?xml version='1.0' encoding='utf-8'?>\r\n<svg xmlns=\"http://www.w3.org/2000/svg\">\r\n <polyline points=\"-100,-100,100-100,100-100-100,-100-100,200\" />\r\n</svg>\r\n"
```
