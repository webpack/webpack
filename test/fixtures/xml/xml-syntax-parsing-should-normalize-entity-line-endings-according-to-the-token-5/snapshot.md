## tokenizes: tokens

```
doctype[0,62|10,14|-1,-1|-1,-1|16,60] open[62,68|63,67] text[68,75] close[75,82|77,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes[0]: Doctype[0,62] name="root"
  childNodes[1]: Element[62,82] name="root" name[63,67] content[68,75] startTag[62,68] endTag[75,82]
    childNodes[0]: ProcessingInstruction[68,75] name="target" value="a\nb"
    childNodes[1]: Element[68,75] name="child" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE root [<!ENTITY value "<?target a&#13;b?><child/>">]><root>&value;</root>
```
