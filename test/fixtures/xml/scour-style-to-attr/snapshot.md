## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" open[22,62|23,26] text[62,63] open[63,69|64,68] text[69,72] attr[80,82|84,85|83,84|85,86]" open[72,87|73,79] text[87,92] attr[98,103|105,108|104,105|108,109]" attr[110,116|118,121|117,118|121,122]" open[92,124|93,97|122,123]/ text[124,127] close[127,136|129,135] text[136,137] close[137,144|139,143] text[144,145] attr[151,153|155,158|154,155|158,159]" attr[160,165|167,241|166,167|241,242]" open[145,245|146,150|243,244]/ text[245,246] close[246,252|248,251] text[252,253] end=253
```

## parses: tree

```
Document[0,253]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,252] name="svg" name[23,26] content[62,246] startTag[22,62] endTag[246,252]
    attributes: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,63] value="\n"
    childNodes[1]: Element[63,144] name="defs" name[64,68] content[69,137] startTag[63,69] endTag[137,144]
      childNodes[0]: Text[69,72] value="\n  "
      childNodes[1]: Element[72,136] name="marker" name[73,79] content[87,127] startTag[72,87] endTag[127,136]
        attributes: Attribute[80,86] name="id" value="m" name[80,82] value[84,85]
        childNodes[0]: Text[87,92] value="\n    "
        childNodes[1]: Element[92,124] name="rect" selfClosing name[93,97] content[124,124] startTag[92,124]
          attributes[0]: Attribute[98,109] name="width" value="200" name[98,103] value[105,108]
          attributes[1]: Attribute[110,122] name="height" value="100" name[110,116] value[118,121]
        childNodes[2]: Text[124,127] value="\n  "
      childNodes[2]: Text[136,137] value="\n"
    childNodes[2]: Text[144,145] value="\n"
    childNodes[3]: Element[145,245] name="line" selfClosing name[146,150] content[245,245] startTag[145,245]
      attributes[0]: Attribute[151,159] name="x2" value="100" name[151,153] value[155,158]
      attributes[1]: Attribute[160,242] name="style" value="stroke:#000; marker-start:url(#m); marker-end:url(#m); marker-mid: url(#m)" name[160,165] value[167,241]
    childNodes[4]: Text[245,246] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="m">
    <rect width="200" height="100"/>
  </marker>
</defs>
<line
  x2="100"
  style="stroke:#000; marker-start:url(#m); marker-end:url(#m); marker-mid: url(#m)"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="m">
    <rect width="200" height="100"/>
  </marker>
</defs>
<line x2="100" style="stroke:#000; marker-start:url(#m); marker-end:url(#m); marker-mid: url(#m)"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="m">
    <rect width="200" height="100"/>
  </marker>
</defs>
<line x2="100" style="stroke:#000;marker-start:url(#m);marker-end:url(#m);marker-mid:url(#m)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><rect height="100" width="200"/></marker><line style="stroke:#000; marker-start:url(#m); marker-end:url(#m); marker-mid: url(#m)" x2="100"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="m">
    <rect width="200" height="100"/>
  </marker>
</defs>
<line x2="100" style="stroke:#000; marker-start:url(#m); marker-end:url(#m); marker-mid: url(#m)" />
</svg>

```
