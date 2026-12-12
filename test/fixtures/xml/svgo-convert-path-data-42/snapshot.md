## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,69|53,54|69,70]" attr[71,81|83,95|82,83|95,96]" open[45,98|46,50|96,97]/ text[98,99] close[99,105|101,104] text[105,106] end=106
```

## parses: tree

```
Document[0,106]
  childNodes: Element[0,105] name="svg" name[1,4] content[40,99] startTag[0,40] endTag[99,105]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,98] name="path" selfClosing name[46,50] content[98,98] startTag[45,98]
      attributes[0]: Attribute[51,70] name="d" value="M10 10M50 50h20" name[51,52] value[54,69]
      attributes[1]: Attribute[71,96] name="marker-mid" value="url(#marker)" name[71,81] value[83,95]
    childNodes[2]: Text[98,99] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10M50 50h20" marker-mid="url(#marker)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 10m40 40h20" marker-mid="url(#marker)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10M50 50h20" marker-mid="url(#marker)"/>
</svg>

```
