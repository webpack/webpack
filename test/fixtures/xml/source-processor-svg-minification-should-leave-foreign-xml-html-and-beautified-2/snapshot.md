## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,50|52,59|51,52|59,60]" attr[61,62|64,72|63,64|72,73]" attr[74,83|85,95|84,85|95,96]" open[40,98|41,45|96,97]/ close[98,104|100,103] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,104] name="svg" name[1,4] content[40,98] startTag[0,40] endTag[98,104]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,98] name="path" selfClosing name[41,45] content[98,98] startTag[40,98]
      attributes[0]: Attribute[46,60] name="fill" value="#ff0000" name[46,50] value[52,59]
      attributes[1]: Attribute[61,73] name="d" value="M000 000" name[61,62] value[64,72]
      attributes[2]: Attribute[74,96] name="transform" value="scale(001)" name[74,83] value[85,95]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path fill="#ff0000" d="M000 000" transform="scale(001)"/></svg>
```

## prints {"xml":false,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns=http://www.w3.org/2000/svg><path fill=#ff0000 d="M0 0" transform=scale(1) /></svg>
```
