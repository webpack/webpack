## tokenizes: tokens

```
doctype[0,57|10,13|-1,-1|-1,-1|15,55] attr[62,67|69,95|68,69|95,96]" open[57,97|58,61] attr[103,112|114,135|113,114|135,136]" open[97,138|98,102|136,137]/ close[138,144|140,143] end=144
```

## parses: tree

```
Document[0,144]
  childNodes[0]: Doctype[0,57] name="svg"
  childNodes[1]: Element[57,144] name="svg" name[58,61] content[97,138] startTag[57,97] endTag[138,144]
    attributes: Attribute[62,96] name="xmlns" value="http://www.w3.org/2000/svg" name[62,67] value[69,95]
    childNodes: Element[97,138] name="path" selfClosing name[98,102] content[138,138] startTag[97,138]
      attributes: Attribute[103,136] name="transform" value="matrix(1 0 0 1 10 20)" name[103,112] value[114,135]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST path transform CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><path transform="matrix(1 0 0 1 10 20)"/></svg>
```
