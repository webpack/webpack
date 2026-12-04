## tokenizes: tokens

```
doctype[0,62|10,14|-1,-1|-1,-1|16,60] text[62,64] open[64,70|65,69] text[70,77] close[77,84|79,83] end=84
```

## parses: tree

```
Document[0,84]
  childNodes[0]: Doctype[0,62] name="root"
  childNodes[1]: Element[64,84] name="root" name[65,69] content[70,77] startTag[64,70] endTag[77,84]
    childNodes[0]: ProcessingInstruction[70,77] name="target" value="a\nb"
    childNodes[1]: Element[70,77] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
"<!DOCTYPE root [<!ENTITY value \"<?target a&#13;b?><child/>\">]>\r\n<root>&value;</root>"
```
