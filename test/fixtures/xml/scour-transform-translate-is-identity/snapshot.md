## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" attr[109,116|118,126|117,118|126,127]" open[55,128|56,59] text[128,130] attr[136,142|144,161|143,144|161,162]" attr[163,165|167,168|166,167|168,169]" attr[170,172|174,175|173,174|175,176]" attr[177,186|188,239|187,188|239,240]" open[130,242|131,135|240,241]/ text[242,244] attr[250,256|258,275|257,258|275,276]" attr[277,279|281,282|280,281|282,283]" attr[284,286|288,289|287,288|289,290]" open[244,292|245,249|290,291]/ text[292,293] close[293,299|295,298] text[299,300] end=300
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
    childNodes[1]: Element[130,242] name="line" selfClosing name[131,135] content[242,242] startTag[130,242]
      attributes[0]: Attribute[136,162] name="stroke" value="rgba(255,0,0,0.5)" name[136,142] value[144,161]
      attributes[1]: Attribute[163,169] name="y1" value="9" name[163,165] value[167,168]
      attributes[2]: Attribute[170,176] name="x1" value="9" name[170,172] value[174,175]
      attributes[3]: Attribute[177,240] name="transform" value="translate(0, 20) translate(10) translate(-10 -20.0)" name[177,186] value[188,239]
    childNodes[2]: Text[242,244] value="\n "
    childNodes[3]: Element[244,292] name="line" selfClosing name[245,249] content[292,292] startTag[244,292]
      attributes[0]: Attribute[250,276] name="stroke" value="rgba(0,0,255,0.5)" name[250,256] value[258,275]
      attributes[1]: Attribute[277,283] name="y1" value="9" name[277,279] value[281,282]
      attributes[2]: Attribute[284,290] name="x1" value="9" name[284,286] value[288,289]
    childNodes[4]: Text[292,293] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line
  stroke="rgba(255,0,0,0.5)" y1="9" x1="9"
  transform="translate(0, 20) translate(10) translate(-10 -20.0)"
/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="translate(0, 20) translate(10) translate(-10 -20.0)"/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="-9 0 9 9" xmlns="http://www.w3.org/2000/svg"><path d="M9 9 0 0" stroke="rgba(255,0,0,0.5)"/><path d="M9 9 0 0" stroke="rgba(0,0,255,0.5)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="translate(0, 20) translate(10) translate(-10 -20.0)"/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="translate(0, 20) translate(10) translate(-10 -20.0)"/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>

```
