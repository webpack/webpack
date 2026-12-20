## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,62|59,60|62,63]" attr[64,71|73,84|72,73|84,85]" open[0,86|1,4] attr[91,96|98,100|97,98|100,101]" attr[102,108|110,112|109,110|112,113]" open[86,115|87,90|113,114]/ close[115,121|117,120] text[121,122] end=122
```

## parses: tree

```
Document[0,122]
  childNodes: Element[0,121] name="svg" name[1,4] content[86,115] startTag[0,86] endTag[115,121]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,63] name="height" value="50" name[52,58] value[60,62]
    attributes[3]: Attribute[64,85] name="viewBox" value="0 0 200 100" name[64,71] value[73,84]
    childNodes: Element[86,115] name="svg" selfClosing name[87,90] content[115,115] startTag[86,115]
      attributes[0]: Attribute[91,101] name="width" value="10" name[91,96] value[98,100]
      attributes[1]: Attribute[102,113] name="height" value="10" name[102,108] value[110,112]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="100" height="50"
  viewBox="0 0 200 100"
><svg width="10" height="10"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgDimensions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><svg width="10" height="10"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 200 100"><svg width="10" height="10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 200 100"><svg width="10" height="10"/></svg>

```
