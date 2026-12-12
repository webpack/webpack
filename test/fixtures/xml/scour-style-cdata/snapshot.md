## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" attr[138,143|145,148|144,145|148,149]" attr[150,156|158,161|157,158|161,162]" open[55,163|56,59] text[163,165] open[165,171|166,170] text[171,174] attr[181,185|187,195|186,187|195,196]" open[174,197|175,180] text[197,201] comment[201,263|210,260|201,210]<![CDATA[ text[263,266] close[266,274|268,273] text[274,277] attr[293,295|297,316|296,297|316,317]" attr[318,320|322,323|321,322|323,324]" attr[325,327|329,330|328,329|330,331]" attr[332,334|336,337|335,336|337,338]" attr[339,341|343,344|342,343|344,345]" open[277,346|278,292] text[346,350] attr[356,366|368,371|367,368|371,372]" attr[373,379|381,382|380,381|382,383]" open[350,386|351,355|384,385]/ text[386,390] attr[396,406|408,413|407,408|413,414]" attr[415,421|423,424|422,423|424,425]" open[390,428|391,395|426,427]/ text[428,431] close[431,448|433,447] text[448,450] close[450,457|452,456] text[457,460] attr[466,471|473,476|472,473|476,477]" attr[478,484|486,489|485,486|489,490]" open[460,493|461,465|491,492]/ text[493,494] close[494,500|496,499] text[500,501] end=501
```

## parses: tree

```
Document[0,501]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,500] name="svg" name[56,59] content[163,494] startTag[55,163] endTag[494,500]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    attributes[2]: Attribute[138,149] name="width" value="200" name[138,143] value[145,148]
    attributes[3]: Attribute[150,162] name="height" value="200" name[150,156] value[158,161]
    childNodes[0]: Text[163,165] value="\n\t"
    childNodes[1]: Element[165,457] name="defs" name[166,170] content[171,450] startTag[165,171] endTag[450,457]
      childNodes[0]: Text[171,174] value="\n\t\t"
      childNodes[1]: Element[174,274] name="style" name[175,180] content[197,266] startTag[174,197] endTag[266,274]
        attributes: Attribute[181,196] name="type" value="text/css" name[181,185] value[187,195]
        childNodes: Text[197,266] value="\n\t\t\t\n\t\t\t\trect { fill: url(#somethingreallylong); }\n\t\t\t\n\t\t"
      childNodes[2]: Text[274,277] value="\n\t\t"
      childNodes[3]: Element[277,448] name="linearGradient" name[278,292] content[346,431] startTag[277,346] endTag[431,448]
        attributes[0]: Attribute[293,317] name="id" value="somethingreallylong" name[293,295] value[297,316]
        attributes[1]: Attribute[318,324] name="x1" value="0" name[318,320] value[322,323]
        attributes[2]: Attribute[325,331] name="x2" value="0" name[325,327] value[329,330]
        attributes[3]: Attribute[332,338] name="y1" value="0" name[332,334] value[336,337]
        attributes[4]: Attribute[339,345] name="y2" value="1" name[339,341] value[343,344]
        childNodes[0]: Text[346,350] value="\n\t\t\t"
        childNodes[1]: Element[350,386] name="stop" selfClosing name[351,355] content[386,386] startTag[350,386]
          attributes[0]: Attribute[356,372] name="stop-color" value="red" name[356,366] value[368,371]
          attributes[1]: Attribute[373,383] name="offset" value="0" name[373,379] value[381,382]
        childNodes[2]: Text[386,390] value="\n\t\t\t"
        childNodes[3]: Element[390,428] name="stop" selfClosing name[391,395] content[428,428] startTag[390,428]
          attributes[0]: Attribute[396,414] name="stop-color" value="green" name[396,406] value[408,413]
          attributes[1]: Attribute[415,425] name="offset" value="1" name[415,421] value[423,424]
        childNodes[4]: Text[428,431] value="\n\t\t"
      childNodes[4]: Text[448,450] value="\n\t"
    childNodes[2]: Text[457,460] value="\n\n\t"
    childNodes[3]: Element[460,493] name="rect" selfClosing name[461,465] content[493,493] startTag[460,493]
      attributes[0]: Attribute[466,477] name="width" value="100" name[466,471] value[473,476]
      attributes[1]: Attribute[478,490] name="height" value="100" name[478,484] value[486,489]
    childNodes[4]: Text[493,494] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="200" height="200"
>
	<defs>
		<style type="text/css">
			
				rect { fill: url(#somethingreallylong); }
			
		</style>
		<linearGradient id="somethingreallylong" x1="0" x2="0" y1="0" y2="1">
			<stop stop-color="red" offset="0"/>
			<stop stop-color="green" offset="1"/>
		</linearGradient>
	</defs>

	<rect width="100" height="100"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200">
	<defs>
		<style type="text/css">
			
				rect { fill: url(#somethingreallylong); }
			
		</style>
		<linearGradient id="somethingreallylong" x1="0" x2="0" y1="0" y2="1">
			<stop stop-color="red" offset="0"/>
			<stop stop-color="green" offset="1"/>
		</linearGradient>
	</defs>

	<rect width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200">
	<defs>
		<style type="text/css">rect{fill:url(#somethingreallylong)}</style>
		<linearGradient id="somethingreallylong" x1="0" x2="0" y1="0" y2="1">
			<stop stop-color="red" offset="0"/>
			<stop stop-color="green" offset="1"/>
		</linearGradient>
	</defs>

	<rect width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="200" width="200" xmlns="http://www.w3.org/2000/svg"><defs><style type="text/css">
			
				rect { fill: url(#somethingreallylong); }
			
		</style><linearGradient id="somethingreallylong" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="red"/><stop offset="1" stop-color="green"/></linearGradient></defs><rect height="100" width="100"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200">
	<defs>
		<style type="text/css">
			<![CDATA[
				rect { fill: url(#somethingreallylong); }
			]]>
		</style>
		<linearGradient id="somethingreallylong" x1="0" x2="0" y1="0" y2="1">
			<stop stop-color="red" offset="0" />
			<stop stop-color="green" offset="1" />
		</linearGradient>
	</defs>

	<rect width="100" height="100" />
</svg>

```
