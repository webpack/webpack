## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] attr[99,101|103,109|102,103|109,110]" attr[111,123|125,128|124,125|128,129]" open[96,130|97,98] text[130,133] attr[136,150|152,155|151,152|155,156]" open[133,157|134,135] text[157,162] attr[168,172|174,178|173,174|178,179]" attr[180,186|188,192|187,188|192,193]" attr[194,206|208,209|207,208|209,210]" attr[211,216|218,221|217,218|221,222]" attr[223,229|231,234|230,231|234,235]" open[162,237|163,167|235,236]/ text[237,242] attr[248,252|254,258|253,254|258,259]" attr[260,265|267,270|266,267|270,271]" attr[272,278|280,283|279,280|283,284]" open[242,287|243,247|285,286]/ text[287,290] close[290,294|292,293] text[294,297] attr[305,309|311,315|310,311|315,316]" attr[317,323|325,328|324,325|328,329]" attr[330,332|334,336|333,334|336,337]" attr[338,340|342,344|341,342|344,345]" attr[346,347|349,351|348,349|351,352]" open[297,355|298,304|353,354]/ text[355,356] close[356,360|358,359] text[360,361] close[361,367|363,366] text[367,368] end=368
```

## parses: tree

```
Document[0,368]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,367] name="svg" name[56,59] content[95,361] startTag[55,95] endTag[361,367]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,360] name="g" name[97,98] content[130,356] startTag[96,130] endTag[356,360]
      attributes[0]: Attribute[99,110] name="id" value="grampa" name[99,101] value[103,109]
      attributes[1]: Attribute[111,129] name="fill-opacity" value="0.4" name[111,123] value[125,128]
      childNodes[0]: Text[130,133] value="\n  "
      childNodes[1]: Element[133,294] name="g" name[134,135] content[157,290] startTag[133,157] endTag[290,294]
        attributes: Attribute[136,156] name="stroke-opacity" value="0.8" name[136,150] value[152,155]
        childNodes[0]: Text[157,162] value="\n    "
        childNodes[1]: Element[162,237] name="rect" selfClosing name[163,167] content[237,237] startTag[162,237]
          attributes[0]: Attribute[168,179] name="fill" value="#0F0" name[168,172] value[174,178]
          attributes[1]: Attribute[180,193] name="stroke" value="#0F0" name[180,186] value[188,192]
          attributes[2]: Attribute[194,210] name="stroke-width" value="5" name[194,206] value[208,209]
          attributes[3]: Attribute[211,222] name="width" value="100" name[211,216] value[218,221]
          attributes[4]: Attribute[223,235] name="height" value="300" name[223,229] value[231,234]
        childNodes[2]: Text[237,242] value="\n    "
        childNodes[3]: Element[242,287] name="rect" selfClosing name[243,247] content[287,287] startTag[242,287]
          attributes[0]: Attribute[248,259] name="fill" value="#0F0" name[248,252] value[254,258]
          attributes[1]: Attribute[260,271] name="width" value="200" name[260,265] value[267,270]
          attributes[2]: Attribute[272,284] name="height" value="100" name[272,278] value[280,283]
        childNodes[4]: Text[287,290] value="\n  "
      childNodes[2]: Text[294,297] value="\n  "
      childNodes[3]: Element[297,355] name="circle" selfClosing name[298,304] content[355,355] startTag[297,355]
        attributes[0]: Attribute[305,316] name="fill" value="#0F0" name[305,309] value[311,315]
        attributes[1]: Attribute[317,329] name="stroke" value="0F0" name[317,323] value[325,328]
        attributes[2]: Attribute[330,337] name="cx" value="50" name[330,332] value[334,336]
        attributes[3]: Attribute[338,345] name="cy" value="50" name[338,340] value[342,344]
        attributes[4]: Attribute[346,352] name="r" value="20" name[346,347] value[349,351]
      childNodes[4]: Text[355,356] value="\n"
    childNodes[2]: Text[360,361] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<g id="grampa" fill-opacity="0.4">
  <g stroke-opacity="0.8">
    <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
    <rect fill="#0F0" width="200" height="100"/>
  </g>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/>
</g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g id="grampa" fill-opacity="0.4">
  <g stroke-opacity="0.8">
    <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
    <rect fill="#0F0" width="200" height="100"/>
  </g>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/>
</g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill-opacity=".4" id="grampa"><g fill="#0F0" stroke-opacity=".8"><rect stroke="#0F0" height="300" stroke-width="5" width="100"/><path d="M0 0h200v100H0z"/></g><circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g id="grampa" fill-opacity="0.4">
  <g stroke-opacity="0.8">
    <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
    <rect fill="#0F0" width="200" height="100"/>
  </g>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/>
</g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<g id="grampa" fill-opacity="0.4">
  <g stroke-opacity="0.8">
    <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
    <rect fill="#0F0" width="200" height="100" />
  </g>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20" />
</g>
</svg>

```
