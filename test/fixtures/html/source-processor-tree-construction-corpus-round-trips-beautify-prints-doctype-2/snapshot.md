## tokenizes: tokens

```
doctype[0,92|10,14|23,47|53,90] open[92,95|93,94] open[95,102|96,101] end=102
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,92] name="html" publicId[23,47] systemId[53,90]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[92,102] name="p" name[93,94] content[95,102] startTag[92,95]
        childNodes: Element[95,102] name="table" name[96,101] content[102,102] startTag[95,102]
```

## parses: errors

```
warning[0,92]:unknown-doctype warning[102,102]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 3.2//EN"
   "http://www.w3.org/TR/html4/strict.dtd"><p><table></table>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 3.2//EN"
   "http://www.w3.org/TR/html4/strict.dtd"><p><table></table></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,92] name="html" publicId[23,47] systemId[53,90]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[92,102] name="p" name[93,94] content[95,102] startTag[92,95]
        childNodes: Element[95,102] name="table" name[96,101] content[102,102] startTag[95,102]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,92]:unknown-doctype warning[102,102]:expected-closing-tag-but-got-eof
```
