## tokenizes: tokens

```
doctype[0,38|10,13|-1,-1|-1,-1|15,36] attr[43,48|50,76|49,50|76,77]" open[38,78|39,42] attr[84,86|88,90|87,88|90,91]" attr[92,94|96,98|95,96|98,99]" attr[100,102|104,106|103,104|106,107]" attr[108,110|112,114|111,112|114,115]" open[78,117|79,83|115,116]/ close[117,123|119,122] end=123
```

## parses: tree

```
Document[0,123]
  childNodes[0]: Doctype[0,38] name="svg"
  childNodes[1]: Element[38,123] name="svg" name[39,42] content[78,117] startTag[38,78] endTag[117,123]
    attributes: Attribute[43,77] name="xmlns" value="http://www.w3.org/2000/svg" name[43,48] value[50,76]
    childNodes: Element[78,117] name="line" selfClosing name[79,83] content[117,117] startTag[78,117]
      attributes[0]: Attribute[84,91] name="x1" value="10" name[84,86] value[88,90]
      attributes[1]: Attribute[92,99] name="y1" value="20" name[92,94] value[96,98]
      attributes[2]: Attribute[100,107] name="x2" value="10" name[100,102] value[104,106]
      attributes[3]: Attribute[108,115] name="y2" value="30" name[108,110] value[112,114]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ELEMENT svg (line)>]><svg xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="20" x2="10" y2="30"/></svg>
```

## prints {"xml":true,"mode":"minify","convertSvgShapes":true,"sortAttributes":true,"removeSvgMetadata":true}: code

```
<!DOCTYPE svg [<!ELEMENT svg (line)>]><svg xmlns="http://www.w3.org/2000/svg"><line x1="10" x2="10" y1="20" y2="30"/></svg>
```
