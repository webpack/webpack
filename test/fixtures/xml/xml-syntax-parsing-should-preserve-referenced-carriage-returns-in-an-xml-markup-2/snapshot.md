## tokenizes: tokens

```
doctype[0,51|10,14|-1,-1|-1,-1|16,49] text[51,53] open[53,59|54,58] text[59,66] close[66,73|68,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes[0]: Doctype[0,51] name="root"
  childNodes[1]: Element[53,73] name="root" name[54,58] content[59,66] startTag[53,59] endTag[66,73]
    childNodes[0]: Text[59,66] value="a\rb"
    childNodes[1]: Element[59,66] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
"<!DOCTYPE root [<!ENTITY value \"a&#13;b<child/>\">]>\r\n<root>&value;</root>"
```
