## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,53|46,47|53,54]" open[0,56|1,4|54,55]/ end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,56] name="svg" selfClosing name[1,4] content[56,56] startTag[0,56]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,54] name="width" value="001.00" name[40,45] value[47,53]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="001.00"/>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1"/>
```
