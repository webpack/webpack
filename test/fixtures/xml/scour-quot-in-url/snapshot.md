## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,139] open[139,145|140,144] text[145,147] attr[163,165|167,168|166,167|168,169]" attr[170,172|174,175|173,174|175,176]" attr[177,179|181,182|180,181|182,183]" attr[184,186|188,189|187,188|189,190]" attr[191,193|195,196|194,195|196,197]" open[147,198|148,162] text[198,201] attr[207,213|215,216|214,215|216,217]" attr[218,228|230,234|229,230|234,235]" open[201,238|202,206|236,237]/ text[238,241] attr[247,253|255,256|254,255|256,257]" attr[258,268|270,274|269,270|274,275]" open[241,277|242,246|275,276]/ text[277,279] close[279,296|281,295] text[296,297] close[297,304|299,303] text[304,305] attr[311,316|318,321|317,318|321,322]" attr[323,329|331,334|330,331|334,335]" attr[336,340|342,361|341,342|361,362]" open[305,364|306,310|362,363]/ text[364,365] close[365,371|367,370] text[371,372] end=372
```

## parses: tree

```
Document[0,372]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,371] name="svg" name[56,59] content[138,365] startTag[55,138] endTag[365,371]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,139] value="\n"
    childNodes[1]: Element[139,304] name="defs" name[140,144] content[145,297] startTag[139,145] endTag[297,304]
      childNodes[0]: Text[145,147] value="\n\t"
      childNodes[1]: Element[147,296] name="linearGradient" name[148,162] content[198,279] startTag[147,198] endTag[279,296]
        attributes[0]: Attribute[163,169] name="id" value="g" name[163,165] value[167,168]
        attributes[1]: Attribute[170,176] name="x1" value="0" name[170,172] value[174,175]
        attributes[2]: Attribute[177,183] name="y1" value="0" name[177,179] value[181,182]
        attributes[3]: Attribute[184,190] name="x2" value="1" name[184,186] value[188,189]
        attributes[4]: Attribute[191,197] name="y2" value="0" name[191,193] value[195,196]
        childNodes[0]: Text[198,201] value="\n\t\t"
        childNodes[1]: Element[201,238] name="stop" selfClosing name[202,206] content[238,238] startTag[201,238]
          attributes[0]: Attribute[207,217] name="offset" value="0" name[207,213] value[215,216]
          attributes[1]: Attribute[218,235] name="stop-color" value="#0F0" name[218,228] value[230,234]
        childNodes[2]: Text[238,241] value="\n\t\t"
        childNodes[3]: Element[241,277] name="stop" selfClosing name[242,246] content[277,277] startTag[241,277]
          attributes[0]: Attribute[247,257] name="offset" value="1" name[247,253] value[255,256]
          attributes[1]: Attribute[258,275] name="stop-color" value="#00F" name[258,268] value[270,274]
        childNodes[4]: Text[277,279] value="\n\t"
      childNodes[2]: Text[296,297] value="\n"
    childNodes[2]: Text[304,305] value="\n"
    childNodes[3]: Element[305,364] name="rect" selfClosing name[306,310] content[364,364] startTag[305,364]
      attributes[0]: Attribute[311,322] name="width" value="100" name[311,316] value[318,321]
      attributes[1]: Attribute[323,335] name="height" value="100" name[323,329] value[331,334]
      attributes[2]: Attribute[336,362] name="fill" value="url(\"#g\")" name[336,340] value[342,361]
    childNodes[4]: Text[364,365] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
<defs>
	<linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
		<stop offset="0" stop-color="#0F0"/>
		<stop offset="1" stop-color="#00F"/>
	</linearGradient>
</defs>
<rect width="100" height="100" fill="url(&quot;#g&quot;)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
	<linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
		<stop offset="0" stop-color="#0F0"/>
		<stop offset="1" stop-color="#00F"/>
	</linearGradient>
</defs>
<rect width="100" height="100" fill='url("#g")'/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#0F0"/><stop offset="1" stop-color="#00F"/></linearGradient><path d="M0 0h100v100H0z" fill='url("#g")'/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
	<linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
		<stop offset="0" stop-color="#0F0"/>
		<stop offset="1" stop-color="#00F"/>
	</linearGradient>
</defs>
<rect width="100" height="100" fill='url("#g")'/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
	<linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
		<stop offset="0" stop-color="#0F0" />
		<stop offset="1" stop-color="#00F"/>
	</linearGradient>
</defs>
<rect width="100" height="100" fill="url(&quot;#g&quot;)"/>
</svg>

```
