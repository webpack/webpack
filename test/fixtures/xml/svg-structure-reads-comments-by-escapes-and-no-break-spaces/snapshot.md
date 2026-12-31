## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,56|54,55|56,57]" attr[58,64|66,67|65,66|67,68]" attr[69,74|76,102|75,76|102,103]" open[42,105|43,47|103,104]/ text[105,107] attr[113,118|120,121|119,120|121,122]" attr[123,129|131,132|130,131|132,133]" attr[134,139|141,155|140,141|155,156]" open[107,158|108,112|156,157]/ text[158,160] attr[166,171|173,174|172,173|174,175]" attr[176,182|184,185|183,184|185,186]" attr[187,192|194,208|193,194|208,209]" open[160,211|161,165|209,210]/ text[211,212] close[212,218|214,217] text[218,219] end=219
```

## parses: tree

```
Document[0,219]
  childNodes: Element[0,218] name="svg" name[1,4] content[40,212] startTag[0,40] endTag[212,218]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,105] name="rect" selfClosing name[43,47] content[105,105] startTag[42,105]
      attributes[0]: Attribute[48,57] name="width" value="1" name[48,53] value[55,56]
      attributes[1]: Attribute[58,68] name="height" value="1" name[58,64] value[66,67]
      attributes[2]: Attribute[69,103] name="style" value="fill:r\\65/**/d;stroke:blue" name[69,74] value[76,102]
    childNodes[2]: Text[105,107] value="\n\t"
    childNodes[3]: Element[107,158] name="rect" selfClosing name[108,112] content[158,158] startTag[107,158]
      attributes[0]: Attribute[113,122] name="width" value="2" name[113,118] value[120,121]
      attributes[1]: Attribute[123,133] name="height" value="1" name[123,129] value[131,132]
      attributes[2]: Attribute[134,156] name="style" value="fill: blue/**/" name[134,139] value[141,155]
    childNodes[4]: Text[158,160] value="\n\t"
    childNodes[5]: Element[160,211] name="rect" selfClosing name[161,165] content[211,211] startTag[160,211]
      attributes[0]: Attribute[166,175] name="width" value="3" name[166,171] value[173,174]
      attributes[1]: Attribute[176,186] name="height" value="1" name[176,182] value[184,185]
      attributes[2]: Attribute[187,209] name="style" value="fill: /**/blue" name[187,192] value[194,208]
    childNodes[6]: Text[211,212] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="1" height="1" style="fill:r\65/**/d;stroke:blue"/>
	<rect width="2" height="1" style="fill: blue/**/"/>
	<rect width="3" height="1" style="fill: /**/blue"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:r\65/**/d;stroke:blue"/><rect width="2" height="1" style="fill: blue/**/"/><rect width="3" height="1" style="fill: /**/blue"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="1" height="1" style="fill:r\65/**/d;stroke:blue"/>
	<rect width="2" height="1" style="fill: blue/**/"/>
	<rect width="3" height="1" style="fill: /**/blue"/>
</svg>

```
