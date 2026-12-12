## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" attr[109,116|118,126|117,118|126,127]" open[55,128|56,59] text[128,130] attr[136,142|144,161|143,144|161,162]" attr[163,165|167,168|166,167|168,169]" attr[170,172|174,175|173,174|175,176]" attr[177,186|188,207|187,188|207,208]" open[130,210|131,135|208,209]/ text[210,212] attr[218,224|226,243|225,226|243,244]" attr[245,247|249,250|248,249|250,251]" attr[252,254|256,257|255,256|257,258]" open[212,260|213,217|258,259]/ text[260,261] close[261,267|263,266] text[267,268] end=268
```

## parses: tree

```
Document[0,268]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,267] name="svg" name[56,59] content[128,261] startTag[55,128] endTag[261,267]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="version" value="1.1" name[95,102] value[104,107]
    attributes[2]: Attribute[109,127] name="viewBox" value="-9 0 9 9" name[109,116] value[118,126]
    childNodes[0]: Text[128,130] value="\n "
    childNodes[1]: Element[130,210] name="line" selfClosing name[131,135] content[210,210] startTag[130,210]
      attributes[0]: Attribute[136,162] name="stroke" value="rgba(255,0,0,0.5)" name[136,142] value[144,161]
      attributes[1]: Attribute[163,169] name="y1" value="9" name[163,165] value[167,168]
      attributes[2]: Attribute[170,176] name="x1" value="9" name[170,172] value[174,175]
      attributes[3]: Attribute[177,208] name="transform" value="scale(1 1) scale(1)" name[177,186] value[188,207]
    childNodes[2]: Text[210,212] value="\n "
    childNodes[3]: Element[212,260] name="line" selfClosing name[213,217] content[260,260] startTag[212,260]
      attributes[0]: Attribute[218,244] name="stroke" value="rgba(0,0,255,0.5)" name[218,224] value[226,243]
      attributes[1]: Attribute[245,251] name="y1" value="9" name[245,247] value[249,250]
      attributes[2]: Attribute[252,258] name="x1" value="9" name[252,254] value[256,257]
    childNodes[4]: Text[260,261] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="scale(1 1) scale(1)"/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="scale(1 1) scale(1)"/>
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
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="scale(1 1) scale(1)"/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="-9 0 9 9">
 <line stroke="rgba(255,0,0,0.5)" y1="9" x1="9" transform="scale(1 1) scale(1)"/>
 <line stroke="rgba(0,0,255,0.5)" y1="9" x1="9"/>
</svg>

```
