## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,52|54,67|53,54|67,68]" open[40,69|41,42] attr[75,76|78,84|77,78|84,85]" attr[86,95|97,122|96,97|122,123]" open[69,125|70,74|123,124]/ close[125,129|127,128] close[129,135|131,134] text[135,136] end=136
```

## parses: tree

```
Document[0,136]
  childNodes: Element[0,135] name="svg" name[1,4] content[40,129] startTag[0,40] endTag[129,135]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,129] name="g" name[41,42] content[69,125] startTag[40,69] endTag[125,129]
      attributes: Attribute[43,68] name="transform" value="translate(66)" name[43,52] value[54,67]
      childNodes: Element[69,125] name="path" selfClosing name[70,74] content[125,125] startTag[69,125]
        attributes[0]: Attribute[75,85] name="d" value="M0 0h1" name[75,76] value[78,84]
        attributes[1]: Attribute[86,123] name="transform" value="translate(3 15) scale(.7)" name[86,95] value[97,122]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(66)"><path d="M0 0h1" transform="translate(3 15) scale(.7)"/></g></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h1" transform="translate(69 15) scale(.7)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(66)"><path d="M0 0h1" transform="translate(3 15) scale(.7)"/></g></svg>

```
