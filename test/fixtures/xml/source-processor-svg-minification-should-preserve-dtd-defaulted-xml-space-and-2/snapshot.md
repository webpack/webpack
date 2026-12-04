## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" open[31,71|32,35] text[71,72] open[72,75|73,74] text[75,76] close[76,80|78,79] text[80,81] close[81,87|83,86] end=87
```

## parses: tree

```
Document[0,87]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,87] name="svg" name[32,35] content[71,81] startTag[31,71] endTag[81,87]
    attributes: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    childNodes[0]: Text[71,72] value=" "
    childNodes[1]: Element[72,80] name="g" name[73,74] content[75,76] startTag[72,75] endTag[76,80]
      childNodes: Text[75,76] value=" "
    childNodes[2]: Text[80,81] value=" "
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"> <g> </g> </svg>
```
