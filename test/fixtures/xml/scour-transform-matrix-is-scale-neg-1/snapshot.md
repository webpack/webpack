## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" attr[109,116|118,127|117,118|127,128]" open[55,129|56,59] text[129,131] attr[137,143|145,162|144,145|162,163]" attr[164,166|168,169|167,168|169,170]" attr[171,173|175,176|174,175|176,177]" attr[178,187|189,210|188,189|210,211]" open[131,213|132,136|211,212]/ text[213,214] close[214,220|216,219] text[220,221] end=221
```

## parses: tree

```
Document[0,221]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,220] name="svg" name[56,59] content[129,214] startTag[55,129] endTag[214,220]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="version" value="1.1" name[95,102] value[104,107]
    attributes[2]: Attribute[109,128] name="viewBox" value="-9 -9 9 9" name[109,116] value[118,127]
    childNodes[0]: Text[129,131] value="\n "
    childNodes[1]: Element[131,213] name="line" selfClosing name[132,136] content[213,213] startTag[131,213]
      attributes[0]: Attribute[137,163] name="stroke" value="rgba(255,0,0,0.5)" name[137,143] value[145,162]
      attributes[1]: Attribute[164,170] name="y1" value="9" name[164,166] value[168,169]
      attributes[2]: Attribute[171,177] name="x1" value="9" name[171,173] value[175,176]
      attributes[3]: Attribute[178,211] name="transform" value="matrix(-1 0 0 -1 0 0)" name[178,187] value[189,210]
    childNodes[2]: Text[213,214] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 -9 9 9">
 <line
  stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(-1 0 0 -1 0 0)"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 -9 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(-1 0 0 -1 0 0)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="-9 -9 9 9" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="rgba(255,0,0,0.5)" transform="scale(-1)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 -9 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(-1 0 0 -1 0 0)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 -9 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="matrix(-1 0 0 -1 0 0)"/>
</svg>

```
