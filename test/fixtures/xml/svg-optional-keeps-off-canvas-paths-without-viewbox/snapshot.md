## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,58|48,49|58,59]" open[40,61|41,45|59,60]/ close[61,67|63,66] text[67,68] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,67] name="svg" name[1,4] content[40,61] startTag[0,40] endTag[61,67]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,61] name="path" selfClosing name[41,45] content[61,61] startTag[40,61]
      attributes: Attribute[46,59] name="d" value="M-90 10h1" name[46,47] value[49,58]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```

## prints {"xml":true,"mode":"minify","removeOffCanvasSvgPaths":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```
