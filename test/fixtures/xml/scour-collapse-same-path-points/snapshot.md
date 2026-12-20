## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" attr[138,143|145,148|144,145|148,149]" attr[150,156|158,161|157,158|161,162]" open[55,163|56,59] text[163,166] attr[172,178|180,186|179,180|186,187]" attr[188,192|194,197|193,194|197,198]" attr[199,200|202,270|201,202|270,271]" open[166,273|167,171|271,272]/ text[273,274] close[274,280|276,279] text[280,281] end=281
```

## parses: tree

```
Document[0,281]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,280] name="svg" name[56,59] content[163,274] startTag[55,163] endTag[274,280]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    attributes[2]: Attribute[138,149] name="width" value="210" name[138,143] value[145,148]
    attributes[3]: Attribute[150,162] name="height" value="210" name[150,156] value[158,161]
    childNodes[0]: Text[163,166] value="\n  "
    childNodes[1]: Element[166,273] name="path" selfClosing name[167,171] content[273,273] startTag[166,273]
      attributes[0]: Attribute[172,187] name="stroke" value="yellow" name[172,178] value[180,186]
      attributes[1]: Attribute[188,198] name="fill" value="red" name[188,192] value[194,197]
      attributes[2]: Attribute[199,271] name="d" value="M100,100 L200.12345,200.12345 C215,205 185,195 200.12345,200.12345 Z" name[199,200] value[202,270]
    childNodes[2]: Text[273,274] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="210" height="210"
>
  <path
  stroke="yellow" fill="red"
  d="M100,100 L200.12345,200.12345 C215,205 185,195 200.12345,200.12345 Z"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="210" height="210">
  <path stroke="yellow" fill="red" d="M100,100 L200.12345,200.12345 C215,205 185,195 200.12345,200.12345 Z"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="210" width="210" xmlns="http://www.w3.org/2000/svg"><path d="M100 100l100.12345 100.12345c14.87655 4.87655-15.12345-5.12345 0 0z" fill="red" stroke="yellow"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="210" height="210">
  <path stroke="yellow" fill="red" d="M100,100 L200.12345,200.12345 C215,205 185,195 200.12345,200.12345 Z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="210" height="210">
  <path stroke="yellow" fill="red" d="M100,100 L200.12345,200.12345 C215,205 185,195 200.12345,200.12345 Z"/>
</svg>

```
