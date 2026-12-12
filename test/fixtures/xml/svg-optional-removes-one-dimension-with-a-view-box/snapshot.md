## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,59|61,72|60,61|72,73]" open[0,75|1,4|73,74]/ text[75,76] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,75] name="svg" selfClosing name[1,4] content[75,75] startTag[0,75]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,73] name="viewBox" value="0 0 200 100" name[52,59] value[61,72]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" viewBox="0 0 200 100"/>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgDimensions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"/>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" viewBox="0 0 200 100"/>

```
