## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,57|48,49|57,58]" open[0,59|1,4] attr[66,70|72,88|71,72|88,89]" open[59,90|60,65] text[90,97] close[97,105|99,104] open[105,112|106,111] text[112,114] open[114,118|115,116|116,117]/ close[118,126|120,125] close[126,132|128,131] end=132
```

## parses: tree

```
Document[0,132]
  childNodes: Element[0,132] name="svg" name[1,4] content[59,126] startTag[0,59] endTag[126,132]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,58] name="xmlns:p" value="urn:data" name[40,47] value[49,57]
    childNodes[0]: Element[59,105] name="style" name[60,65] content[90,97] startTag[59,90] endTag[97,105]
      attributes: Attribute[66,89] name="type" value="application/data" name[66,70] value[72,88]
      childNodes: Text[90,97] value="p:Thing"
    childNodes[1]: Element[105,126] name="style" name[106,111] content[112,118] startTag[105,112] endTag[118,126]
      childNodes[0]: Text[112,114] value="p:"
      childNodes[1]: Element[114,118] name="g" selfClosing name[115,116] content[118,118] startTag[114,118]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:data"><style type="application/data">p:Thing</style><style>p:<g/></style></svg>
```
