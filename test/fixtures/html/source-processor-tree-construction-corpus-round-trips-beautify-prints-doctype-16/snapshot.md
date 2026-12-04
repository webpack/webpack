## tokenizes: tokens

```
doctype[0,92|10,14|23,47|53,90] open[92,95|93,94] open[95,102|96,101] close[102,110|104,109] close[110,114|112,113] end=114
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,92] name="html" publicId[23,47] systemId[53,90]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[92,114] name="p" name[93,94] content[95,110] startTag[92,95] endTag[110,114]
        childNodes: Element[95,110] name="table" name[96,101] content[102,102] startTag[95,102] endTag[102,110]
```

## parses: errors

```
warning[0,92]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 3.2//EN"
   "http://www.w3.org/TR/html4/strict.dtd"><p><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,92] name="html" publicId[23,47] systemId[53,90]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[92,114] name="p" name[93,94] content[95,110] startTag[92,95] endTag[110,114]
        childNodes: Element[95,110] name="table" name[96,101] content[102,102] startTag[95,102] endTag[102,110]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,92]:unknown-doctype
```
