## tokenizes: tokens

```
warning[6,7]:unexpected-solidus-in-tag attr[6,9|-1,-1] open[0,10|1,5] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,10] name="html" name[1,5] content[10,10] startTag[0,10]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,9] name="dir" name[6,9]
```

## parses: errors

```
warning[6,7]:unexpected-solidus-in-tag warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html/dir></html>
```

## prints {"mode":"copy"}: code

```
<html/dir>
```
