## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,104|106,132|105,106|132,133]" attr[134,146|148,174|147,148|174,175]" open[55,176|56,59] text[176,178] attr[184,190|192,195|191,192|195,196]" attr[197,202|204,207|203,204|207,208]" open[178,210|179,183|208,209]/ text[210,212] attr[222,228|230,233|229,230|233,234]" attr[235,240|242,245|241,242|245,246]" open[212,247|213,221] text[247,250] open[250,257|251,256] text[257,261] close[261,269|263,268] text[269,271] close[271,282|273,281] text[282,284] attr[297,303|305,308|304,305|308,309]" attr[310,315|317,320|316,317|320,321]" open[284,323|285,296|321,322]/ text[323,325] attr[335,344|346,354|345,346|354,355]" open[325,356|326,334] text[356,371] close[371,382|373,381] text[382,383] close[383,389|385,388] text[389,390] end=390
```

## parses: tree

```
Document[0,390]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,389] name="svg" name[56,59] content[176,383] startTag[55,176] endTag[383,389]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,133] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[95,104] value[106,132]
    attributes[2]: Attribute[134,175] name="xmlns:vector" value="http://www.w3.org/2000/svg" name[134,146] value[148,174]
    childNodes[0]: Text[176,178] value="\n\t"
    childNodes[1]: Element[178,210] name="rect" selfClosing name[179,183] content[210,210] startTag[178,210]
      attributes[0]: Attribute[184,196] name="height" value="300" name[184,190] value[192,195]
      attributes[1]: Attribute[197,208] name="width" value="300" name[197,202] value[204,207]
    childNodes[2]: Text[210,212] value="\n\t"
    childNodes[3]: Element[212,282] name="svg:rect" name[213,221] content[247,271] startTag[212,247] endTag[271,282]
      attributes[0]: Attribute[222,234] name="height" value="200" name[222,228] value[230,233]
      attributes[1]: Attribute[235,246] name="width" value="200" name[235,240] value[242,245]
      childNodes[0]: Text[247,250] value="\n\t\t"
      childNodes[1]: Element[250,269] name="title" name[251,256] content[257,261] startTag[250,257] endTag[261,269]
        childNodes: Text[257,261] value="Test"
      childNodes[2]: Text[269,271] value="\n\t"
    childNodes[4]: Text[282,284] value="\n\t"
    childNodes[5]: Element[284,323] name="vector:rect" selfClosing name[285,296] content[323,323] startTag[284,323]
      attributes[0]: Attribute[297,309] name="height" value="100" name[297,303] value[305,308]
      attributes[1]: Attribute[310,321] name="width" value="100" name[310,315] value[317,320]
    childNodes[6]: Text[323,325] value="\n\t"
    childNodes[7]: Element[325,382] name="svg:text" name[326,334] content[356,371] startTag[325,356] endTag[371,382]
      attributes: Attribute[335,355] name="xml:space" value="preserve" name[335,344] value[346,354]
      childNodes: Text[356,371] value="  Hallo World  "
    childNodes[8]: Text[382,383] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:vector="http://www.w3.org/2000/svg"
>
	<rect height="300" width="300"/>
	<svg:rect height="200" width="200">
		<title>Test</title>
	</svg:rect>
	<vector:rect height="100" width="100"/>
	<svg:text xml:space="preserve">  Hallo World  </svg:text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:vector="http://www.w3.org/2000/svg">
	<rect height="300" width="300"/>
	<svg:rect height="200" width="200">
		<title>Test</title>
	</svg:rect>
	<vector:rect height="100" width="100"/>
	<svg:text xml:space="preserve">  Hallo World  </svg:text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:vector="http://www.w3.org/2000/svg"><rect height="300" width="300"/><svg:rect height="200" width="200">
		<title>Test</title>
	</svg:rect><vector:rect height="100" width="100"/><svg:text xml:space="preserve">  Hallo World  </svg:text></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:vector="http://www.w3.org/2000/svg">
	<rect height="300" width="300"/>
	<svg:rect height="200" width="200">
		<title>Test</title>
	</svg:rect>
	<vector:rect height="100" width="100"/>
	<svg:text xml:space="preserve">  Hallo World  </svg:text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:vector="http://www.w3.org/2000/svg">
	<rect height="300" width="300"/>
	<svg:rect height="200" width="200">
		<title>Test</title>
	</svg:rect>
	<vector:rect height="100" width="100"/>
	<svg:text xml:space="preserve">  Hallo World  </svg:text>
</svg>

```
