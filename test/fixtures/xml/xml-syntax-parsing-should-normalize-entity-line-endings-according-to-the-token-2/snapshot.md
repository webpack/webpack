## tokenizes: tokens

```
doctype[0,63|10,14|-1,-1|-1,-1|16,61] text[63,65] open[65,71|66,70] text[71,78] close[78,85|80,84] end=85
```

## parses: tree

```
Document[0,85]
  childNodes[0]: Doctype[0,63] name="root"
  childNodes[1]: Element[65,85] name="root" name[66,70] content[71,78] startTag[65,71] endTag[78,85]
    childNodes[0]: Text[71,78] value="a\rb"
    childNodes[1]: Element[71,78] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
"<!DOCTYPE root [<!ENTITY value \"<![CDATA[a&#13;b]]><child/>\">]>\r\n<root>&value;</root>"
```
