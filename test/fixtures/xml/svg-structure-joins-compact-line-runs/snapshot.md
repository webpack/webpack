## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,61|48,49|61,62]" open[40,64|41,45|62,63]/ close[64,70|66,69] text[70,71] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,70] name="svg" name[1,4] content[40,64] startTag[0,40] endTag[64,70]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,64] name="path" selfClosing name[41,45] content[64,64] startTag[40,64]
      attributes: Attribute[46,62] name="d" value="M10 50h10 10" name[46,47] value[49,61]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50h10 10"/></svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50h10 10"/></svg>

```
