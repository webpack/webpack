## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[106,110|112,116|111,112|116,117]" attr[118,124|126,168|125,126|168,169]" open[97,172|98,105|170,171]/ text[172,174] attr[183,187|189,194|188,189|194,195]" attr[196,202|204,233|203,204|233,234]" open[174,237|175,182|235,236]/ text[237,238] close[238,244|240,243] text[244,245] end=245
```

## parses: tree

```
Document[0,245]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,244] name="svg" name[56,59] content[95,238] startTag[55,95] endTag[238,244]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n\t"
    childNodes[1]: Element[97,172] name="polygon" selfClosing name[98,105] content[172,172] startTag[97,172]
      attributes[0]: Attribute[106,117] name="fill" value="blue" name[106,110] value[112,116]
      attributes[1]: Attribute[118,169] name="points" value="50,50 150,50 150,150 50,150 +5e1,500.00e-1" name[118,124] value[126,168]
    childNodes[2]: Text[172,174] value="\n\t"
    childNodes[3]: Element[174,237] name="polygon" selfClosing name[175,182] content[237,237] startTag[174,237]
      attributes[0]: Attribute[183,195] name="fill" value="green" name[183,187] value[189,194]
      attributes[1]: Attribute[196,234] name="points" value="200,50 300,50 300,150 200,150" name[196,202] value[204,233]
    childNodes[4]: Text[237,238] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="50,50 150,50 150,150 50,150 +5e1,500.00e-1"/>
	<polygon fill="green" points="200,50 300,50 300,150 200,150"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="50,50 150,50 150,150 50,150 +5e1,500.00e-1"/>
	<polygon fill="green" points="200,50 300,50 300,150 200,150"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><polygon fill="blue" points="50 50 150 50 150 150 50 150 50 500.00e-1"/><path fill="green" d="M200 50H300V150H200"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="50,50 150,50 150,150 50,150 +5e1,500.00e-1"/>
	<polygon fill="green" points="200,50 300,50 300,150 200,150"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
	<polygon fill="blue" points="50,50 150,50 150,150 50,150 +5e1,500.00e-1" />
	<polygon fill="green" points="200,50 300,50 300,150 200,150" />
</svg>

```
