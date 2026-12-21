## tokenizes: tokens

```
doctype[0,46|10,13|-1,-1|-1,-1|15,44] attr[51,56|58,84|57,58|84,85]" open[46,86|47,50] attr[92,94|96,98|95,96|98,99]" attr[100,102|104,106|103,104|106,107]" attr[108,110|112,114|111,112|114,115]" attr[116,118|120,122|119,120|122,123]" open[86,125|87,91|123,124]/ close[125,131|127,130] end=131
```

## parses: tree

```
Document[0,131]
  childNodes[0]: Doctype[0,46] name="svg"
  childNodes[1]: Element[46,131] name="svg" name[47,50] content[86,125] startTag[46,86] endTag[125,131]
    attributes: Attribute[51,85] name="xmlns" value="http://www.w3.org/2000/svg" name[51,56] value[58,84]
    childNodes: Element[86,125] name="line" selfClosing name[87,91] content[125,125] startTag[86,125]
      attributes[0]: Attribute[92,99] name="x1" value="10" name[92,94] value[96,98]
      attributes[1]: Attribute[100,107] name="y1" value="20" name[100,102] value[104,106]
      attributes[2]: Attribute[108,115] name="x2" value="10" name[108,110] value[112,114]
      attributes[3]: Attribute[116,123] name="y2" value="30" name[116,118] value[120,122]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST line x1 CDATA "10">]><svg xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="20" x2="10" y2="30"/></svg>
```

## prints {"xml":true,"mode":"minify","convertSvgShapes":true,"sortAttributes":true,"removeSvgMetadata":true}: code

```
<!DOCTYPE svg [<!ATTLIST line x1 CDATA "10">]><svg xmlns="http://www.w3.org/2000/svg"><line x1="10" x2="10" y1="20" y2="30"/></svg>
```
