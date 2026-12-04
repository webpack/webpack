## tokenizes: tokens

```
doctype[0,51|10,14|-1,-1|-1,-1|16,49] open[51,57|52,56] text[57,64] close[64,71|66,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes[0]: Doctype[0,51] name="root"
  childNodes[1]: Element[51,71] name="root" name[52,56] content[57,64] startTag[51,57] endTag[64,71]
    childNodes[0]: Text[57,64] value="a\rb"
    childNodes[1]: Element[57,64] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE root [<!ENTITY value "a&#13;b<child/>">]><root>&value;</root>
```
