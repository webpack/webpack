## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,51|53,63|52,53|63,64]" open[40,66|41,45|64,65]/ close[66,72|68,71] text[72,73] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,72] name="svg" name[1,4] content[40,66] startTag[0,40] endTag[66,72]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,66] name="rect" selfClosing name[41,45] content[66,66] startTag[40,66]
      attributes: Attribute[46,64] name="style" value="fill:red/*" name[46,51] value[53,63]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="fill:red/*"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="fill:red/*"/></svg>
```
