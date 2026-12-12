## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,22|-1,-1] open[15,23|16,20] text[23,24] close[24,31|26,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,31] name="math" mathml name[16,20] content[23,24] startTag[15,23] endTag[24,31]
        attributes: Attribute[21,22] name="a" name[21,22]
        childNodes: Text[23,24] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><math a>x</math>
```
