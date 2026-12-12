## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,96|98,107|97,98|107,108]" attr[109,110|112,121|111,112|121,122]" open[55,123|56,59] text[123,125] attr[131,132|134,142|133,134|142,143]" attr[144,145|147,153|146,147|153,154]" attr[155,160|162,171|161,162|171,172]" attr[173,179|181,186|180,181|186,187]" attr[188,192|194,198|193,194|198,199]" open[125,202|126,130|200,201]/ text[202,204] attr[210,211|213,223|212,213|223,224]" attr[225,226|228,236|227,228|236,237]" attr[238,243|245,256|244,245|256,257]" attr[258,264|266,272|265,266|272,273]" attr[274,278|280,284|279,280|284,285]" open[204,288|205,209|286,287]/ text[288,289] close[289,295|291,294] text[295,296] end=296
```

## parses: tree

```
Document[0,296]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,295] name="svg" name[56,59] content[123,289] startTag[55,123] endTag[289,295]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="x" value="1.0000000" name[95,96] value[98,107]
    attributes[2]: Attribute[109,122] name="y" value="1.0000000" name[109,110] value[112,121]
    childNodes[0]: Text[123,125] value="\n\t"
    childNodes[1]: Element[125,202] name="rect" selfClosing name[126,130] content[202,202] startTag[125,202]
      attributes[0]: Attribute[131,143] name="x" value="123.4567" name[131,132] value[134,142]
      attributes[1]: Attribute[144,154] name="y" value="123.00" name[144,145] value[147,153]
      attributes[2]: Attribute[155,172] name="width" value="300.00001" name[155,160] value[162,171]
      attributes[3]: Attribute[173,187] name="height" value="1E+02" name[173,179] value[181,186]
      attributes[4]: Attribute[188,199] name="fill" value="lime" name[188,192] value[194,198]
    childNodes[2]: Text[202,204] value="\n\t"
    childNodes[3]: Element[204,288] name="rect" selfClosing name[205,209] content[288,288] startTag[204,288]
      attributes[0]: Attribute[210,224] name="x" value="123.4567px" name[210,211] value[213,223]
      attributes[1]: Attribute[225,237] name="y" value="35.000ex" name[225,226] value[228,236]
      attributes[2]: Attribute[238,257] name="width" value="300.00001pt" name[238,243] value[245,256]
      attributes[3]: Attribute[258,273] name="height" value="5E+01%" name[258,264] value[266,272]
      attributes[4]: Attribute[274,285] name="fill" value="blue" name[274,278] value[280,284]
    childNodes[4]: Text[288,289] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" x="1.0000000" y="1.0000000">
	<rect x="123.4567" y="123.00" width="300.00001" height="1E+02" fill="lime"/>
	<rect
  x="123.4567px" y="35.000ex" width="300.00001pt" height="5E+01%" fill="blue"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" x="1.0000000" y="1.0000000">
	<rect x="123.4567" y="123.00" width="300.00001" height="1E+02" fill="lime"/>
	<rect x="123.4567px" y="35.000ex" width="300.00001pt" height="5E+01%" fill="blue"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg x="1" y="1" xmlns="http://www.w3.org/2000/svg"><rect x="123.4567" y="123" fill="lime" height="100" width="300.00001"/><rect x="123.4567" y="35ex" fill="blue" height="50%" width="300.00001pt"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" x="1.0000000" y="1.0000000">
	<rect x="123.4567" y="123.00" width="300.00001" height="1E+02" fill="lime"/>
	<rect x="123.4567px" y="35.000ex" width="300.00001pt" height="5E+01%" fill="blue"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" x="1.0000000" y="1.0000000">
	<rect x="123.4567" y="123.00" width="300.00001" height="1E+02" fill="lime" />
	<rect x="123.4567px" y="35.000ex" width="300.00001pt" height="5E+01%" fill="blue" />
</svg>

```
