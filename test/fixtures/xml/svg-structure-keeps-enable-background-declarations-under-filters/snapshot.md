## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,80|46,47|80,81]" open[0,82|1,4] attr[90,92|94,95|93,94|95,96]" open[82,98|83,89|96,97]/ attr[104,109|111,112|110,111|112,113]" attr[114,120|122,123|121,122|123,124]" attr[125,131|133,140|132,133|140,141]" open[98,143|99,103|141,142]/ close[143,149|145,148] text[149,150] end=150
```

## parses: tree

```
Document[0,150]
  childNodes: Element[0,149] name="svg" name[1,4] content[82,143] startTag[0,82] endTag[143,149]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,81] name="style" value="enable-background:new 0 0 100 100" name[40,45] value[47,80]
    childNodes[0]: Element[82,98] name="filter" selfClosing name[83,89] content[98,98] startTag[82,98]
      attributes: Attribute[90,96] name="id" value="f" name[90,92] value[94,95]
    childNodes[1]: Element[98,143] name="rect" selfClosing name[99,103] content[143,143] startTag[98,143]
      attributes[0]: Attribute[104,113] name="width" value="1" name[104,109] value[111,112]
      attributes[1]: Attribute[114,124] name="height" value="1" name[114,120] value[122,123]
      attributes[2]: Attribute[125,141] name="filter" value="url(#f)" name[125,131] value[133,140]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100"
><filter id="f"/><rect width="1" height="1" filter="url(#f)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100"><filter id="f"/><rect width="1" height="1" filter="url(#f)"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100"><filter id="f"/><rect width="1" height="1" filter="url(#f)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100"><filter id="f"/><rect width="1" height="1" filter="url(#f)"/></svg>

```
