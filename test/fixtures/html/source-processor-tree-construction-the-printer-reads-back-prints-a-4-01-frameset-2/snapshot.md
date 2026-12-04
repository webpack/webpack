## tokenizes: tokens

```
doctype[0,59|10,14|23,57|-1,-1] open[59,62|60,61] open[62,69|63,68] close[69,77|71,76] close[77,81|79,80] end=81
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,59] name="html" publicId[23,57]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[59,81] name="p" name[60,61] content[62,77] startTag[59,62] endTag[77,81]
        childNodes: Element[62,77] name="table" name[63,68] content[69,69] startTag[62,69] endTag[69,77]
```

## parses: errors

```
warning[0,59]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"><p><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,59] name="html" publicId[23,57]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[59,81] name="p" name[60,61] content[62,77] startTag[59,62] endTag[77,81]
        childNodes: Element[62,77] name="table" name[63,68] content[69,69] startTag[62,69] endTag[69,77]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,59]:unknown-doctype
```
