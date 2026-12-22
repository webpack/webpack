## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,52|46,47|52,53]" open[0,55|1,4|53,54]/ end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,55] name="svg" selfClosing name[1,4] content[55,55] startTag[0,55]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="width" value="0001." name[40,45] value[47,52]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="0001."/>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1"/>
```
