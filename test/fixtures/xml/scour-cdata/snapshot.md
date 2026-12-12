## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[105,109|111,133|110,111|133,134]" open[97,135|98,104] comment[135,167|144,164|135,144]<![CDATA[ close[167,176|169,175] text[176,177] close[177,183|179,182] text[183,184] end=184
```

## parses: tree

```
Document[0,184]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,183] name="svg" name[56,59] content[95,177] startTag[55,95] endTag[177,183]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n "
    childNodes[1]: Element[97,176] name="script" name[98,104] content[135,167] startTag[97,135] endTag[167,176]
      attributes: Attribute[105,134] name="type" value="application/ecmascript" name[105,109] value[111,133]
      childNodes: Text[135,167] value="\n  \talert('pb&j');\n "
    childNodes[2]: Text[176,177] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <script type="application/ecmascript"><![CDATA[
  	alert('pb&j');
 ]]></script>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <script type="application/ecmascript">
  	alert('pb&amp;j');
 </script>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><script type="application/ecmascript">
  	alert('pb&amp;j');
 </script></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <script type="application/ecmascript">
  	alert('pb&amp;j');
 </script>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
 <script type="application/ecmascript"><![CDATA[
  	alert('pb&j');
 ]]></script>
</svg>

```
