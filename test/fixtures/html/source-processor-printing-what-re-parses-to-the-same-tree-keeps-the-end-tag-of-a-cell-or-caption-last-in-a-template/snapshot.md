## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] open[23,29|24,28] open[29,39|30,38] open[39,43|40,42] text[43,44] close[44,49|46,48] close[49,60|51,59] close[60,67|62,66] close[67,76|69,75] text[76,77] end=77
```

## parses: tree

```
Document[0,77]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,76] name="object" name[16,22] content[23,67] startTag[15,23] endTag[67,76]
        childNodes: Element[23,67] name="font" name[24,28] content[29,60] startTag[23,29] endTag[60,67]
          childNodes: Element[29,60] name="template" name[30,38] content[39,49] startTag[29,39] endTag[49,60]
            content: DocumentFragment[0,0]
              childNodes: Element[39,49] name="td" name[40,42] content[43,44] startTag[39,43] endTag[44,49]
                childNodes: Text[43,44] value="x"
      childNodes[1]: Text[76,77] value="z"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><object><font><template><td>x</td></template></font></object>z
```

## prints {"mode":"minify"}: code

```
<!doctype html><object><font><template><td>x</td></template></font></object>z
```
