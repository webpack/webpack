## tokenizes: tokens

```
doctype[0,69|10,13|-1,-1|-1,-1|15,67] attr[74,79|81,107|80,81|107,108]" attr[109,114|116,122|115,116|122,123]" open[69,125|70,73|123,124]/ end=125
```

## parses: tree

```
Document[0,125]
  childNodes[0]: Doctype[0,69] name="svg"
  childNodes[1]: Element[69,125] name="svg" selfClosing name[70,73] content[125,125] startTag[69,125]
    attributes[0]: Attribute[74,108] name="xmlns" value="http://www.w3.org/2000/svg" name[74,79] value[81,107]
    attributes[1]: Attribute[109,123] name="width" value="001.00" name[109,114] value[116,122]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg xmlns="http://www.w3.org/2000/svg" width="001.00"/>
```
