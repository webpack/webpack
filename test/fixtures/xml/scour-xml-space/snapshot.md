## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,84|86,89|85,86|89,90]" attr[91,97|99,101|98,99|101,102]" attr[103,112|114,122|113,114|122,123]" open[39,124|40,43] text[124,128] attr[134,136|138,143|137,138|143,144]" attr[145,146|148,149|147,148|149,150]" attr[151,152|154,156|153,154|156,157]" attr[158,167|169,177|168,169|177,178]" open[128,179|129,133] text[179,196] close[196,203|198,202] text[203,204] close[204,210|206,209] end=210
```

## parses: tree

```
Document[0,210]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"utf-8\""
  childNodes[1]: Element[39,210] name="svg" name[40,43] content[124,204] startTag[39,124] endTag[204,210]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,90] name="width" value="200" name[79,84] value[86,89]
    attributes[2]: Attribute[91,102] name="height" value="50" name[91,97] value[99,101]
    attributes[3]: Attribute[103,123] name="xml:space" value="preserve" name[103,112] value[114,122]
    childNodes[0]: Text[124,128] value="\n   "
    childNodes[1]: Element[128,203] name="text" name[129,133] content[179,196] startTag[128,179] endTag[196,203]
      attributes[0]: Attribute[134,144] name="id" value="text1" name[134,136] value[138,143]
      attributes[1]: Attribute[145,150] name="x" value="5" name[145,146] value[148,149]
      attributes[2]: Attribute[151,157] name="y" value="20" name[151,152] value[154,156]
      attributes[3]: Attribute[158,178] name="xml:space" value="preserve" name[158,167] value[169,177]
      childNodes: Text[179,196] value="Some random text."
    childNodes[2]: Text[203,204] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-8"?><svg
  xmlns="http://www.w3.org/2000/svg" width="200" height="50"
  xml:space="preserve"
>
   <text id="text1" x="5" y="20" xml:space="preserve">Some random text.</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="50" xml:space="preserve">
   <text id="text1" x="5" y="20" xml:space="preserve">Some random text.</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xml:space="preserve" height="50" width="200" xmlns="http://www.w3.org/2000/svg"><text xml:space="preserve" id="text1" x="5" y="20">Some random text.</text></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="50" xml:space="preserve">
   <text id="text1" x="5" y="20" xml:space="preserve">Some random text.</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="50" xml:space="preserve">
   <text id="text1" x="5" y="20" xml:space="preserve">Some random text.</text>
</svg>
```
