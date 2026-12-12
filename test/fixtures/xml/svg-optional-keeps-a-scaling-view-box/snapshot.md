## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,62|59,60|62,63]" attr[64,71|73,84|72,73|84,85]" open[0,87|1,4|85,86]/ text[87,88] end=88
```

## parses: tree

```
Document[0,88]
  childNodes: Element[0,87] name="svg" selfClosing name[1,4] content[87,87] startTag[0,87]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,63] name="height" value="50" name[52,58] value[60,62]
    attributes[3]: Attribute[64,85] name="viewBox" value="0 0 200 100" name[64,71] value[73,84]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="100" height="50"
  viewBox="0 0 200 100"
/>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 200 100"/>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgViewBox":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 200 100"/>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 200 100"/>

```
