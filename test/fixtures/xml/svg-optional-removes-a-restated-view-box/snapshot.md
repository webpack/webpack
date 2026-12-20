## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,52|46,47|52,53]" attr[54,60|62,64|61,62|64,65]" attr[66,73|75,87|74,75|87,88]" open[0,89|1,4] attr[94,99|101,103|100,101|103,104]" attr[105,111|113,115|112,113|115,116]" attr[117,124|126,135|125,126|135,136]" open[89,138|90,93|136,137]/ close[138,144|140,143] text[144,145] end=145
```

## parses: tree

```
Document[0,145]
  childNodes: Element[0,144] name="svg" name[1,4] content[89,138] startTag[0,89] endTag[138,144]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="width" value="100px" name[40,45] value[47,52]
    attributes[2]: Attribute[54,65] name="height" value="50" name[54,60] value[62,64]
    attributes[3]: Attribute[66,88] name="viewBox" value="0,0 100 50.0" name[66,73] value[75,87]
    childNodes: Element[89,138] name="svg" selfClosing name[90,93] content[138,138] startTag[89,138]
      attributes[0]: Attribute[94,104] name="width" value="10" name[94,99] value[101,103]
      attributes[1]: Attribute[105,116] name="height" value="10" name[105,111] value[113,115]
      attributes[2]: Attribute[117,136] name="viewBox" value="0 0 10 10" name[117,124] value[126,135]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="100px" height="50"
  viewBox="0,0 100 50.0"
><svg width="10" height="10" viewBox="0 0 10 10"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgViewBox":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100px" height="50"><svg width="10" height="10" viewBox="0 0 10 10"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100px" height="50" viewBox="0,0 100 50.0"><svg width="10" height="10" viewBox="0 0 10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100px" height="50" viewBox="0,0 100 50.0"><svg width="10" height="10" viewBox="0 0 10 10"/></svg>

```
