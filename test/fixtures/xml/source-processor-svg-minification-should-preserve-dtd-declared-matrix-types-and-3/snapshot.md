## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" open[31,71|32,35] attr[77,86|88,109|87,88|109,110]" open[71,112|72,76|110,111]/ close[112,118|114,117] end=118
```

## parses: tree

```
Document[0,118]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,118] name="svg" name[32,35] content[71,112] startTag[31,71] endTag[112,118]
    attributes: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    childNodes: Element[71,112] name="path" selfClosing name[72,76] content[112,112] startTag[71,112]
      attributes: Attribute[77,110] name="transform" value="matrix(1 0 0 1 10 20)" name[77,86] value[88,109]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><path transform="matrix(1 0 0 1 10 20)"/></svg>
```
