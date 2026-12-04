## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,13] attr[22,30|32,32|31,32|32,33]" open[14,34|15,21] open[34,41|35,39|39,40]/ close[41,50|43,49] open[50,68|51,66|66,67]/ close[68,77|70,76] close[77,84|79,83] end=84
```

## parses: tree

```
Document[0,84]
  childNodes: Element[0,84] name="root" name[1,5] content[6,77] startTag[0,6] endTag[77,84]
    childNodes: Element[6,77] name="select" name[7,13] content[14,68] startTag[6,14] endTag[68,77]
      childNodes[0]: Element[14,50] name="option" name[15,21] content[34,41] startTag[14,34] endTag[41,50]
        attributes: Attribute[22,33] name="selected" name[22,30] value[32,32]
        childNodes: Element[34,41] name="span" selfClosing name[35,39] content[41,41] startTag[34,41]
      childNodes[1]: Element[50,68] name="selectedcontent" selfClosing name[51,66] content[68,68] startTag[50,68]
```

## prints {"xml":true,"mode":"minify"}: code

```
<root><select><option selected=""><span/></option><selectedcontent/></select></root>
```
