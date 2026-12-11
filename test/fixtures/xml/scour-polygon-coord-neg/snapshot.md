## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,40] attr[45,50|52,78|51,52|78,79]" open[40,80|41,44] text[80,83] attr[92,98|100,141|99,100|141,142]" open[83,145|84,91|143,144]/ text[145,147] close[147,153|149,152] text[153,155] end=155
```

## parses: tree

```
Document[0,155]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version='1.0' encoding='utf-8'"
  childNodes[1]: Element[40,153] name="svg" name[41,44] content[80,147] startTag[40,80] endTag[147,153]
    attributes: Attribute[45,79] name="xmlns" value="http://www.w3.org/2000/svg" name[45,50] value[52,78]
    childNodes[0]: Text[80,83] value="\n "
    childNodes[1]: Element[83,145] name="polygon" selfClosing name[84,91] content[145,145] startTag[83,145]
      attributes: Attribute[92,142] name="points" value="100,-100,100-100,100-100-100,-100-100,200" name[92,98] value[100,141]
    childNodes[2]: Text[145,147] value="\n"
```

## prints {"mode":"beautify"}: code

```
"<?xml version='1.0' encoding='utf-8'?><svg xmlns=\"http://www.w3.org/2000/svg\">\r\n <polygon points=\"100,-100,100-100,100-100-100,-100-100,200\"/>\r\n</svg>"
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <polygon points="100,-100,100-100,100-100-100,-100-100,200"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><polygon points="100,-100,100-100,100-100-100,-100-100,200"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <polygon points="100,-100,100-100,100-100-100,-100-100,200"/>
</svg>
```

## prints {"mode":"copy"}: code

```
"<?xml version='1.0' encoding='utf-8'?>\r\n<svg xmlns=\"http://www.w3.org/2000/svg\">\r\n <polygon points=\"100,-100,100-100,100-100-100,-100-100,200\" />\r\n</svg>\r\n"
```
