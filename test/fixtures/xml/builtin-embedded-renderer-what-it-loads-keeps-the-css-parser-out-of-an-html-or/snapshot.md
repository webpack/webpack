## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]' open[0,40|1,4] open[40,47|41,45|45,46]/ close[47,53|49,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,53] name="svg" name[1,4] content[40,47] startTag[0,40] endTag[47,53]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,47] name="rect" selfClosing name[41,45] content[47,47] startTag[40,47]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns='http://www.w3.org/2000/svg'><rect/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>
```
