## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,48|50,51|49,50|51,52]" attr[53,58|60,64|59,60|64,65]" open[40,67|41,45|65,66]/ attr[73,78|80,83|79,80|83,84]" open[67,86|68,72|84,85]/ close[86,92|88,91] text[92,93] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,92] name="svg" name[1,4] content[40,86] startTag[0,40] endTag[86,92]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,67] name="rect" selfClosing name[41,45] content[67,67] startTag[40,67]
      attributes[0]: Attribute[46,52] name="id" value="x" name[46,48] value[50,51]
      attributes[1]: Attribute[53,65] name="width" value="1.50" name[53,58] value[60,64]
    childNodes[1]: Element[67,86] name="rect" selfClosing name[68,72] content[86,86] startTag[67,86]
      attributes: Attribute[73,84] name="width" value="2.0" name[73,78] value[80,83]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect id="x" width="1.50"/><rect width="2.0"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"removeSvgElements":{"id":["x"]}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="2"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect id="x" width="1.50"/><rect width="2.0"/></svg>

```
