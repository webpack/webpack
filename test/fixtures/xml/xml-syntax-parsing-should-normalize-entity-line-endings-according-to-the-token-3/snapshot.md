## tokenizes: tokens

```
doctype[0,58|10,14|-1,-1|-1,-1|16,56] open[58,64|59,63] text[64,71] close[71,78|73,77] end=78
```

## parses: tree

```
Document[0,78]
  childNodes[0]: Doctype[0,58] name="root"
  childNodes[1]: Element[58,78] name="root" name[59,63] content[64,71] startTag[58,64] endTag[71,78]
    childNodes[0]: Comment[64,71] value="a\nb"
    childNodes[1]: Element[64,71] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE root [<!ENTITY value "<!--a&#13;b--><child/>">]><root>&value;</root>
```
