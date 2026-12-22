## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" open[31,71|32,35] attr[77,79|81,83|80,81|83,84]" attr[85,87|89,91|88,89|91,92]" attr[93,95|97,99|96,97|99,100]" attr[101,103|105,107|104,105|107,108]" open[71,110|72,76|108,109]/ close[110,116|112,115] end=116
```

## parses: tree

```
Document[0,116]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,116] name="svg" name[32,35] content[71,110] startTag[31,71] endTag[110,116]
    attributes: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    childNodes: Element[71,110] name="line" selfClosing name[72,76] content[110,110] startTag[71,110]
      attributes[0]: Attribute[77,84] name="x1" value="10" name[77,79] value[81,83]
      attributes[1]: Attribute[85,92] name="y1" value="20" name[85,87] value[89,91]
      attributes[2]: Attribute[93,100] name="x2" value="10" name[93,95] value[97,99]
      attributes[3]: Attribute[101,108] name="y2" value="30" name[101,103] value[105,107]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="20" x2="10" y2="30"/></svg>
```

## prints {"xml":true,"mode":"minify","convertSvgShapes":true,"sortAttributes":true,"removeSvgMetadata":true}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><line x1="10" x2="10" y1="20" y2="30"/></svg>
```
