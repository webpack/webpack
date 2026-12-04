## tokenizes: tokens

```
doctype[0,52|10,13|-1,-1|-1,-1|15,50] attr[57,62|64,90|63,64|90,91]" open[52,92|53,56] attr[95,102|104,112|103,104|112,113]" open[92,115|93,94|113,114]/ close[115,121|117,120] end=121
```

## parses: tree

```
Document[0,121]
  childNodes[0]: Doctype[0,52] name="svg"
  childNodes[1]: Element[52,121] name="svg" name[53,56] content[92,115] startTag[52,92] endTag[115,121]
    attributes: Attribute[57,91] name="xmlns" value="http://www.w3.org/2000/svg" name[57,62] value[64,90]
    childNodes: Element[92,115] name="g" selfClosing name[93,94] content[115,115] startTag[92,115]
      attributes: Attribute[95,113] name="xmlns:p" value="urn:kept" name[95,102] value[104,112]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST g xmlns:p CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><g xmlns:p="urn:kept"/></svg>
```
