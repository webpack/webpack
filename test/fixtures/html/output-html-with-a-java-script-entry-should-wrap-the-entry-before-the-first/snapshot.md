## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] text[34,39] close[39,47|41,46] close[47,54|49,53] open[54,60|55,59] attr[68,73|-1,-1] attr[74,77|79,85|78,79|85,86]" open[60,87|61,67] close[87,96|89,95] close[96,103|98,102] close[103,110|105,109] end=110
```

## parses: tree

```
Document[0,110]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,110] name="html" name[16,20] content[21,103] startTag[15,21] endTag[103,110]
    childNodes[0]: Element[21,47] name="head" name[22,26] content[27,47] startTag[21,27]
      childNodes: Element[27,47] name="title" name[28,33] content[34,39] startTag[27,34] endTag[39,47]
        childNodes: Text[34,39] value="Title"
    childNodes[1]: Element[54,110] name="body" name[55,59] content[60,110] startTag[54,60]
      childNodes: Element[60,96] name="script" name[61,67] content[87,87] startTag[60,87] endTag[87,96]
        attributes[0]: Attribute[68,73] name="defer" name[68,73]
        attributes[1]: Attribute[74,86] name="src" value="./a.js" name[74,77] value[79,85]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head><title>Title</title></head
  ><body><script defer src="./a.js"></script></body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Title</title></head><body><script defer src=./a.js></script></body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><head><title>Title</title></head><body><script defer src="./a.js"></script></body></html>
```
