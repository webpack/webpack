## tokenizes: tokens

```
doctype[0,63|10,14|-1,-1|-1,-1|16,61] open[63,69|64,68] text[69,76] close[76,83|78,82] end=83
```

## parses: tree

```
Document[0,83]
  childNodes[0]: Doctype[0,63] name="root"
  childNodes[1]: Element[63,83] name="root" name[64,68] content[69,76] startTag[63,69] endTag[76,83]
    childNodes[0]: Text[69,76] value="a\rb"
    childNodes[1]: Element[69,76] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE root [<!ENTITY value "<![CDATA[a&#13;b]]><child/>">]><root>&value;</root>
```
