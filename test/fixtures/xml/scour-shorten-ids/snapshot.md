## tokenizes: tokens

```
comment[0,55|2,53|0,2]<? text[55,56] attr[61,66|68,94|67,68|94,95]" attr[96,101|103,106|102,103|106,107]" attr[108,114|116,119|115,116|119,120]" open[56,121|57,60] text[121,123] open[123,129|124,128] text[129,132] attr[148,150|152,207|151,152|207,208]" open[132,209|133,147] text[209,213] attr[219,225|227,228|226,227|228,229]" attr[230,240|242,247|241,242|247,248]" open[213,251|214,218|249,250]/ text[251,255] attr[261,267|269,270|268,269|270,271]" attr[272,282|284,289|283,284|289,290]" open[255,293|256,260|291,292]/ text[293,296] close[296,313|298,312] text[313,315] close[315,322|317,321] text[322,324] attr[330,334|336,397|335,336|397,398]" attr[399,400|402,404|401,402|404,405]" attr[406,407|409,411|408,409|411,412]" attr[413,418|420,423|419,420|423,424]" attr[425,431|433,436|432,433|436,437]" open[324,440|325,329|438,439]/ text[440,441] close[441,447|443,446] text[447,448] end=448
```

## parses: tree

```
Document[0,448]
  childNodes[0]: ProcessingInstruction[0,55] name="xml" value="version=\"1.0\" encoding=\"utf-8\" standalone=\"yes\""
  childNodes[1]: Element[56,447] name="svg" name[57,60] content[121,441] startTag[56,121] endTag[441,447]
    attributes[0]: Attribute[61,95] name="xmlns" value="http://www.w3.org/2000/svg" name[61,66] value[68,94]
    attributes[1]: Attribute[96,107] name="width" value="200" name[96,101] value[103,106]
    attributes[2]: Attribute[108,120] name="height" value="200" name[108,114] value[116,119]
    childNodes[0]: Text[121,123] value="\n\t"
    childNodes[1]: Element[123,322] name="defs" name[124,128] content[129,315] startTag[123,129] endTag[315,322]
      childNodes[0]: Text[129,132] value="\n\t\t"
      childNodes[1]: Element[132,313] name="linearGradient" name[133,147] content[209,296] startTag[132,209] endTag[296,313]
        attributes: Attribute[148,208] name="id" value="this-abomination-should-be-shortened-to-a-single-letter" name[148,150] value[152,207]
        childNodes[0]: Text[209,213] value="\n\t\t\t"
        childNodes[1]: Element[213,251] name="stop" selfClosing name[214,218] content[251,251] startTag[213,251]
          attributes[0]: Attribute[219,229] name="offset" value="0" name[219,225] value[227,228]
          attributes[1]: Attribute[230,248] name="stop-color" value="black" name[230,240] value[242,247]
        childNodes[2]: Text[251,255] value="\n\t\t\t"
        childNodes[3]: Element[255,293] name="stop" selfClosing name[256,260] content[293,293] startTag[255,293]
          attributes[0]: Attribute[261,271] name="offset" value="1" name[261,267] value[269,270]
          attributes[1]: Attribute[272,290] name="stop-color" value="white" name[272,282] value[284,289]
        childNodes[4]: Text[293,296] value="\n\t\t"
      childNodes[2]: Text[313,315] value="\n\t"
    childNodes[2]: Text[322,324] value="\n\t"
    childNodes[3]: Element[324,440] name="rect" selfClosing name[325,329] content[440,440] startTag[324,440]
      attributes[0]: Attribute[330,398] name="fill" value="url(#this-abomination-should-be-shortened-to-a-single-letter)" name[330,334] value[336,397]
      attributes[1]: Attribute[399,405] name="x" value="20" name[399,400] value[402,404]
      attributes[2]: Attribute[406,412] name="y" value="20" name[406,407] value[409,411]
      attributes[3]: Attribute[413,424] name="width" value="160" name[413,418] value[420,423]
      attributes[4]: Attribute[425,437] name="height" value="160" name[425,431] value[433,436]
    childNodes[4]: Text[440,441] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-8" standalone="yes"?><svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
	<defs>
		<linearGradient id="this-abomination-should-be-shortened-to-a-single-letter">
			<stop offset="0" stop-color="black"/>
			<stop offset="1" stop-color="white"/>
		</linearGradient>
	</defs>
	<rect
  fill="url(#this-abomination-should-be-shortened-to-a-single-letter)" x="20"
  y="20" width="160" height="160"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<?xml version="1.0" encoding="utf-8" standalone="yes"?><svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
	<defs>
		<linearGradient id="this-abomination-should-be-shortened-to-a-single-letter">
			<stop offset="0" stop-color="black"/>
			<stop offset="1" stop-color="white"/>
		</linearGradient>
	</defs>
	<rect fill="url(#this-abomination-should-be-shortened-to-a-single-letter)" x="20" y="20" width="160" height="160"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<?xml version="1.0" encoding="utf-8" standalone="yes"?><svg height="200" width="200" xmlns="http://www.w3.org/2000/svg"><linearGradient id="this-abomination-should-be-shortened-to-a-single-letter"><stop offset="0" stop-color="black"/><stop offset="1" stop-color="white"/></linearGradient><path d="M20 20H180V180H20z" fill="url(#this-abomination-should-be-shortened-to-a-single-letter)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<?xml version="1.0" encoding="utf-8" standalone="yes"?><svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
	<defs>
		<linearGradient id="this-abomination-should-be-shortened-to-a-single-letter">
			<stop offset="0" stop-color="black"/>
			<stop offset="1" stop-color="white"/>
		</linearGradient>
	</defs>
	<rect fill="url(#this-abomination-should-be-shortened-to-a-single-letter)" x="20" y="20" width="160" height="160"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
	<defs>
		<linearGradient id="this-abomination-should-be-shortened-to-a-single-letter">
			<stop offset="0" stop-color="black" />
			<stop offset="1" stop-color="white" />
		</linearGradient>
	</defs>
	<rect fill="url(#this-abomination-should-be-shortened-to-a-single-letter)" x="20" y="20" width="160" height="160" />
</svg>

```
