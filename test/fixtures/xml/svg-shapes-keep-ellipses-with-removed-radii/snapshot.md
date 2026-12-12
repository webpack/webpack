## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[50,52|54,58|53,54|58,59]" attr[60,62|64,66|63,64|66,67]" open[41,69|42,49|67,68]/ text[69,70] close[70,76|72,75] text[76,77] end=77
```

## parses: tree

```
Document[0,77]
  childNodes: Element[0,76] name="svg" name[1,4] content[40,70] startTag[0,40] endTag[70,76]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,69] name="ellipse" selfClosing name[42,49] content[69,69] startTag[41,69]
      attributes[0]: Attribute[50,59] name="rx" value="auto" name[50,52] value[54,58]
      attributes[1]: Attribute[60,67] name="ry" value="10" name[60,62] value[64,66]
    childNodes[2]: Text[69,70] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<ellipse rx="auto" ry="10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true,"removeSvgAttributes":["ellipse:ry"]}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><ellipse rx="auto"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<ellipse rx="auto" ry="10"/>
</svg>

```
