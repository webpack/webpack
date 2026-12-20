## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,50|52,55|51,52|55,56]" attr[57,62|64,68|63,64|68,69]" open[40,71|41,45|69,70]/ close[71,77|73,76] text[77,78] end=78
```

## parses: tree

```
Document[0,78]
  childNodes: Element[0,77] name="svg" name[1,4] content[40,71] startTag[0,40] endTag[71,77]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,71] name="rect" selfClosing name[41,45] content[71,71] startTag[40,71]
      attributes[0]: Attribute[46,56] name="fill" value="red" name[46,50] value[52,55]
      attributes[1]: Attribute[57,69] name="width" value="1.50" name[57,62] value[64,68]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect fill="red" width="1.50"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"removeSvgAttributes":["fill"]}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1.5"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect fill="red" width="1.50"/></svg>

```
