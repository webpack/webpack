## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,48|50,52|49,50|52,53]" attr[54,56|58,60|57,58|60,61]" attr[62,64|66,68|65,66|68,69]" attr[70,72|74,76|73,74|76,77]" open[40,79|41,45|77,78]/ attr[85,87|89,91|88,89|91,92]" attr[93,95|97,99|96,97|99,100]" attr[101,103|105,107|104,105|107,108]" attr[109,111|113,115|112,113|115,116]" open[79,118|80,84|116,117]/ close[118,124|120,123] end=124
```

## parses: tree

```
Document[0,124]
  childNodes: Element[0,124] name="svg" name[1,4] content[40,118] startTag[0,40] endTag[118,124]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,79] name="line" selfClosing name[41,45] content[79,79] startTag[40,79]
      attributes[0]: Attribute[46,53] name="x1" value="10" name[46,48] value[50,52]
      attributes[1]: Attribute[54,61] name="y1" value="20" name[54,56] value[58,60]
      attributes[2]: Attribute[62,69] name="x2" value="10" name[62,64] value[66,68]
      attributes[3]: Attribute[70,77] name="y2" value="30" name[70,72] value[74,76]
    childNodes[1]: Element[79,118] name="line" selfClosing name[80,84] content[118,118] startTag[79,118]
      attributes[0]: Attribute[85,92] name="x1" value="20" name[85,87] value[89,91]
      attributes[1]: Attribute[93,100] name="y1" value="30" name[93,95] value[97,99]
      attributes[2]: Attribute[101,108] name="x2" value="20" name[101,103] value[105,107]
      attributes[3]: Attribute[109,116] name="y2" value="40" name[109,111] value[113,115]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="20" x2="10" y2="30"/><line x1="20" y1="30" x2="20" y2="40"/></svg>
```

## prints {"mode":"minify","convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 20V30"/><path d="M20 30V40"/></svg>
```
