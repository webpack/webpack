## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] open[96,102|97,101] text[102,104] open[104,107|105,106] text[107,110] attr[126,128|130,132|129,130|132,133]" open[110,134|111,125] text[134,138] attr[144,150|152,153|151,152|153,154]" attr[155,165|167,171|166,167|171,172]" open[138,174|139,143|172,173]/ text[174,178] attr[184,190|192,193|191,192|193,194]" attr[195,205|207,210|206,207|210,211]" open[178,213|179,183|211,212]/ text[213,216] close[216,233|218,232] text[233,235] close[235,239|237,238] text[239,240] close[240,247|242,246] text[247,248] attr[254,258|260,268|259,260|268,269]" attr[270,275|277,280|276,277|280,281]" attr[282,288|290,293|289,290|293,294]" open[248,297|249,253|295,296]/ text[297,298] close[298,304|300,303] text[304,305] end=305
```

## parses: tree

```
Document[0,305]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,304] name="svg" name[56,59] content[95,298] startTag[55,95] endTag[298,304]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,247] name="defs" name[97,101] content[102,240] startTag[96,102] endTag[240,247]
      childNodes[0]: Text[102,104] value="\n\t"
      childNodes[1]: Element[104,239] name="g" name[105,106] content[107,235] startTag[104,107] endTag[235,239]
        childNodes[0]: Text[107,110] value="\n\t\t"
        childNodes[1]: Element[110,233] name="linearGradient" name[111,125] content[134,216] startTag[110,134] endTag[216,233]
          attributes: Attribute[126,133] name="id" value="g1" name[126,128] value[130,132]
          childNodes[0]: Text[134,138] value="\n\t\t\t"
          childNodes[1]: Element[138,174] name="stop" selfClosing name[139,143] content[174,174] startTag[138,174]
            attributes[0]: Attribute[144,154] name="offset" value="0" name[144,150] value[152,153]
            attributes[1]: Attribute[155,172] name="stop-color" value="blue" name[155,165] value[167,171]
          childNodes[2]: Text[174,178] value="\n\t\t\t"
          childNodes[3]: Element[178,213] name="stop" selfClosing name[179,183] content[213,213] startTag[178,213]
            attributes[0]: Attribute[184,194] name="offset" value="1" name[184,190] value[192,193]
            attributes[1]: Attribute[195,211] name="stop-color" value="red" name[195,205] value[207,210]
          childNodes[4]: Text[213,216] value="\n\t\t"
        childNodes[2]: Text[233,235] value="\n\t"
      childNodes[2]: Text[239,240] value="\n"
    childNodes[2]: Text[247,248] value="\n"
    childNodes[3]: Element[248,297] name="rect" selfClosing name[249,253] content[297,297] startTag[248,297]
      attributes[0]: Attribute[254,269] name="fill" value="url(#g1)" name[254,258] value[260,268]
      attributes[1]: Attribute[270,281] name="width" value="100" name[270,275] value[277,280]
      attributes[2]: Attribute[282,294] name="height" value="100" name[282,288] value[290,293]
    childNodes[4]: Text[297,298] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<defs>
	<g>
		<linearGradient id="g1">
			<stop offset="0" stop-color="blue"/>
			<stop offset="1" stop-color="red"/>
		</linearGradient>
	</g>
</defs>
<rect fill="url(#g1)" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
	<g>
		<linearGradient id="g1">
			<stop offset="0" stop-color="blue"/>
			<stop offset="1" stop-color="red"/>
		</linearGradient>
	</g>
</defs>
<rect fill="url(#g1)" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="g1"><stop offset="0" stop-color="blue"/><stop offset="1" stop-color="red"/></linearGradient><path d="M0 0h100v100H0z" fill="url(#g1)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
	<g>
		<linearGradient id="g1">
			<stop offset="0" stop-color="blue"/>
			<stop offset="1" stop-color="red"/>
		</linearGradient>
	</g>
</defs>
<rect fill="url(#g1)" width="100" height="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
	<g>
		<linearGradient id="g1">
			<stop offset="0" stop-color="blue"/>
			<stop offset="1" stop-color="red"/>
		</linearGradient>
	</g>
</defs>
<rect fill="url(#g1)" width="100" height="100" />
</svg>

```
