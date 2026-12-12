## tokenizes: tokens

```
comment[0,22|2,20|0,2]<? text[22,23] comment[23,37|27,34|23,27]<!-- text[37,38] comment[38,57|42,54|38,42]<!-- text[57,58] attr[63,68|70,96|69,70|96,97]" open[58,98|59,62] text[98,99] close[99,105|101,104] text[105,106] comment[106,120|110,117|106,110]<!-- text[120,121] end=121
```

## parses: tree

```
Document[0,121]
  childNodes[0]: ProcessingInstruction[0,22] name="xml" value="version=\"1.0\" "
  childNodes[1]: Comment[23,37] value=" Empty "
  childNodes[2]: Comment[38,57] value=" Comment #2 "
  childNodes[3]: Element[58,105] name="svg" name[59,62] content[98,99] startTag[58,98] endTag[99,105]
    attributes: Attribute[63,97] name="xmlns" value="http://www.w3.org/2000/svg" name[63,68] value[70,96]
    childNodes: Text[98,99] value="\n"
  childNodes[4]: Comment[106,120] value=" After "
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" ?><!-- Empty --><!-- Comment #2 --><svg xmlns="http://www.w3.org/2000/svg">
</svg><!-- After -->
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" ?>
<!-- Empty -->
<!-- Comment #2 -->
<svg xmlns="http://www.w3.org/2000/svg">
</svg>
<!-- After -->

```
