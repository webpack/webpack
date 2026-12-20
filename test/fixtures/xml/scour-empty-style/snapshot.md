## tokenizes: tokens

```
comment[0,22|2,20|0,2]<? text[22,23] attr[28,33|35,61|34,35|61,62]" open[23,63|24,27] text[63,68] attr[75,77|79,85|78,79|85,86]" open[68,89|69,74|87,88]/ text[89,90] close[90,96|92,95] text[96,97] end=97
```

## parses: tree

```
Document[0,97]
  childNodes[0]: ProcessingInstruction[0,22] name="xml" value="version=\"1.0\" "
  childNodes[1]: Element[23,96] name="svg" name[24,27] content[63,90] startTag[23,63] endTag[90,96]
    attributes: Attribute[28,62] name="xmlns" value="http://www.w3.org/2000/svg" name[28,33] value[35,61]
    childNodes[0]: Text[63,68] value="\n    "
    childNodes[1]: Element[68,89] name="style" selfClosing name[69,74] content[89,89] startTag[68,89]
      attributes: Attribute[75,86] name="id" value="style1" name[75,77] value[79,85]
    childNodes[2]: Text[89,90] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" ?><svg xmlns="http://www.w3.org/2000/svg">
    <style id="style1"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style id="style1"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style id="style1"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style id="style1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" ?>
<svg xmlns="http://www.w3.org/2000/svg">
    <style id="style1" />
</svg>

```
