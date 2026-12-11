## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[80,81|83,84|82,83|84,85]" attr[87,88|90,91|89,90|91,92]' attr[94,95|97,105|96,97|105,106]" attr[108,109|111,119|110,111|119,120]' attr[122,123|125,139|124,125|139,140]' open[39,143|40,43|141,142]/ text[143,144] end=144
```

## parses: tree

```
Document[0,144]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,143] name="svg" selfClosing name[40,43] content[143,143] startTag[39,143]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[80,85] name="a" value="'" name[80,81] value[83,84]
    attributes[2]: Attribute[87,92] name="b" value="\"" name[87,88] value[90,91]
    attributes[3]: Attribute[94,106] name="c" value="''\"" name[94,95] value[97,105]
    attributes[4]: Attribute[108,120] name="d" value="\"\"'" name[108,109] value[111,119]
    attributes[5]: Attribute[122,140] name="e" value="''\"\"" name[122,123] value[125,139]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg
  xmlns="http://www.w3.org/2000/svg" a="'" b='"' c="''&quot;" d='""&apos;'
  e='&apos;&apos;""'
/>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" a="'" b='"' c="''&quot;" d='""&apos;' e="''&quot;&quot;"/>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg a="'" b='"' c="''&quot;" d='""&apos;' e="''&quot;&quot;" xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" a="'" b='"' c="''&quot;" d='""&apos;' e="''&quot;&quot;"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"
 a="'"
 b='"'
 c="''&quot;"
 d='""&apos;'
 e='&apos;&apos;""'
/>

```
