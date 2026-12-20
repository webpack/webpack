## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] open[98,105|99,104] text[105,157] close[157,165|159,164] text[165,168] open[168,174|169,173] text[174,225] close[225,232|227,231] text[232,235] open[235,245|236,244] text[245,300] close[300,311|302,310] text[311,312] close[312,318|314,317] text[318,319] end=319
```

## parses: tree

```
Document[0,319]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,318] name="svg" name[56,59] content[95,312] startTag[55,95] endTag[312,318]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,165] name="title" name[99,104] content[105,157] startTag[98,105] endTag[157,165]
      childNodes: Text[105,157] value="This is a title element with only text node children"
    childNodes[2]: Text[165,168] value="\n  "
    childNodes[3]: Element[168,232] name="desc" name[169,173] content[174,225] startTag[168,174] endTag[225,232]
      childNodes: Text[174,225] value="This is a desc element with only text node children"
    childNodes[4]: Text[232,235] value="\n  "
    childNodes[5]: Element[235,311] name="metadata" name[236,244] content[245,300] startTag[235,245] endTag[300,311]
      childNodes: Text[245,300] value="This is a metadata element with only text node children"
    childNodes[6]: Text[311,312] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <title>This is a title element with only text node children</title>
  <desc>This is a desc element with only text node children</desc>
  <metadata>This is a metadata element with only text node children</metadata>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <title>This is a title element with only text node children</title>
  <desc>This is a desc element with only text node children</desc>
  <metadata>This is a metadata element with only text node children</metadata>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><title>This is a title element with only text node children</title><desc>This is a desc element with only text node children</desc></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <title>This is a title element with only text node children</title>
  <desc>This is a desc element with only text node children</desc>
  <metadata>This is a metadata element with only text node children</metadata>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <title>This is a title element with only text node children</title>
  <desc>This is a desc element with only text node children</desc>
  <metadata>This is a metadata element with only text node children</metadata>
</svg>

```
