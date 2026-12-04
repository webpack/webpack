## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" open[31,71|32,35] open[71,75|72,73|73,74]/ attr[81,93|95,102|94,95|102,103]" open[75,105|76,80|103,104]/ close[105,111|107,110] end=111
```

## parses: tree

```
Document[0,111]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,111] name="svg" name[32,35] content[71,105] startTag[31,71] endTag[105,111]
    attributes: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    childNodes[0]: Element[71,75] name="g" selfClosing name[72,73] content[75,75] startTag[71,75]
    childNodes[1]: Element[75,105] name="path" selfClosing name[76,80] content[105,105] startTag[75,105]
      attributes: Attribute[81,103] name="stroke-width" value="0002.00" name[81,93] value[95,102]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><g/><path stroke-width="0002.00"/></svg>
```
