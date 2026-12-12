## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" attr[109,116|118,126|117,118|126,127]" open[55,128|56,59] text[128,130] attr[136,142|144,161|143,144|161,162]" attr[163,165|167,168|166,167|168,169]" attr[170,172|174,175|173,174|175,176]" attr[177,186|188,212|187,188|212,213]" open[130,215|131,135|213,214]/ text[215,217] comment[217,292|221,289|217,221]<!-- text[292,293] close[293,299|295,298] text[299,300] end=300
```

## parses: tree

```
Document[0,300]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,299] name="svg" name[56,59] content[128,293] startTag[55,128] endTag[293,299]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="version" value="1.1" name[95,102] value[104,107]
    attributes[2]: Attribute[109,127] name="viewBox" value="-9 0 9 9" name[109,116] value[118,126]
    childNodes[0]: Text[128,130] value="\n "
    childNodes[1]: Element[130,215] name="line" selfClosing name[131,135] content[215,215] startTag[130,215]
      attributes[0]: Attribute[136,162] name="stroke" value="rgba(255,0,0,0.5)" name[136,142] value[144,161]
      attributes[1]: Attribute[163,169] name="y1" value="9" name[163,165] value[167,168]
      attributes[2]: Attribute[170,176] name="x1" value="9" name[170,172] value[174,175]
      attributes[3]: Attribute[177,213] name="transform" value="rotate(-540.0) rotate(0)" name[177,186] value[188,212]
    childNodes[2]: Text[215,217] value="\n "
    childNodes[3]: Comment[217,292] value="  all rotation angles can be mapped to the shorter range [-90, 270[ "
    childNodes[4]: Text[292,293] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line
  stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="rotate(-540.0) rotate(0)"
/>
 <!--  all rotation angles can be mapped to the shorter range [-90, 270[ -->
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="rotate(-540.0) rotate(0)"/>
 
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="-9 0 9 9" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="rgba(255,0,0,0.5)" transform="rotate(-540)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="rotate(-540.0) rotate(0)"/>
 
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="rotate(-540.0) rotate(0)"/>
 <!--  all rotation angles can be mapped to the shorter range [-90, 270[ -->
</svg>

```
