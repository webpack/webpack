## tokenizes: tokens

```
doctype[0,58|10,14|-1,-1|-1,-1|16,56] text[58,60] open[60,66|61,65] text[66,73] close[73,80|75,79] end=80
```

## parses: tree

```
Document[0,80]
  childNodes[0]: Doctype[0,58] name="root"
  childNodes[1]: Element[60,80] name="root" name[61,65] content[66,73] startTag[60,66] endTag[73,80]
    childNodes[0]: Comment[66,73] value="a\nb"
    childNodes[1]: Element[66,73] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
"<!DOCTYPE root [<!ENTITY value \"<!--a&#13;b--><child/>\">]>\r\n<root>&value;</root>"
```
