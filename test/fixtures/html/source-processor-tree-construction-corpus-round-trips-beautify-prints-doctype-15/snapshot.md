## tokenizes: tokens

```
doctype[0,29|10,14|23,27|-1,-1] open[29,32|30,31] open[32,39|33,38] close[39,47|41,46] close[47,51|49,50] end=51
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,29] name="html" publicId[23,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[29,51] name="p" name[30,31] content[32,47] startTag[29,32] endTag[47,51]
        childNodes: Element[32,47] name="table" name[33,38] content[39,39] startTag[32,39] endTag[39,47]
```

## parses: errors

```
warning[0,29]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "html"><p><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,29] name="html" publicId[23,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[29,51] name="p" name[30,31] content[32,47] startTag[29,32] endTag[47,51]
        childNodes: Element[32,47] name="table" name[33,38] content[39,39] startTag[32,39] endTag[39,47]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,29]:unknown-doctype
```
