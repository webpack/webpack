## tokenizes: tokens

```
warning[5,6]:unexpected-solidus-in-tag attr[5,8|-1,-1] open[0,9|1,3] end=9
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,9] name="br" selfClosing name[1,3] content[9,9] startTag[0,9]
        attributes: Attribute[5,8] name="foo" name[5,8]
```

## parses: errors

```
warning[5,6]:unexpected-solidus-in-tag warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br /foo>
```

## prints {"mode":"minify"}: code

```
<br foo>
```
