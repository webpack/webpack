## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,65|48,49|65,66]" attr[67,76|78,86|77,78|86,87]" open[40,89|41,45|87,88]/ close[89,95|91,94] text[95,96] end=96
```

## parses: tree

```
Document[0,96]
  childNodes: Element[0,95] name="svg" name[1,4] content[40,89] startTag[0,40] endTag[89,95]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,89] name="path" selfClosing name[41,45] content[89,89] startTag[40,89]
      attributes[0]: Attribute[46,66] name="d" value="M0 0C0 1 1 1 1 0" name[46,47] value[49,65]
      attributes[1]: Attribute[67,87] name="transform" value="scale(2)" name[67,76] value[78,86]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0C0 1 1 1 1 0" transform="scale(2)"/></svg>
```

## prints {"xml":false,"mode":"minify","shortenSvgPathData":true,"convertSvgCurvesToArcs":true,"applySvgTransforms":true}: code

```
<svg xmlns=http://www.w3.org/2000/svg><path d="M0 0c0 1 1 1 1 0" transform=scale(2) /></svg>

```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0C0 1 1 1 1 0" transform="scale(2)"/></svg>

```
