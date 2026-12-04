## tokenizes: tokens

```
doctype[0,64|10,13|-1,-1|-1,-1|15,62] attr[69,74|76,102|75,76|102,103]" open[64,104|65,68] attr[107,112|114,127|113,114|127,128]" open[104,130|105,106|128,129]/ close[130,136|132,135] end=136
```

## parses: tree

```
Document[0,136]
  childNodes[0]: Doctype[0,64] name="svg"
  childNodes[1]: Element[64,136] name="svg" name[65,68] content[104,130] startTag[64,104] endTag[130,136]
    attributes: Attribute[69,103] name="xmlns" value="http://www.w3.org/2000/svg" name[69,74] value[76,102]
    childNodes: Element[104,130] name="g" selfClosing name[105,106] content[130,130] startTag[104,130]
      attributes: Attribute[107,128] name="style" value="fill: #ff0000" name[107,112] value[114,127]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST g style CDATA #FIXED "fill: #ff0000">]><svg xmlns="http://www.w3.org/2000/svg"><g style="fill: #ff0000"/></svg>
```
