## tokenizes: tokens

```
attr[4,7|-1,-1] open[0,10|1,3|8,9]/ end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="br" selfClosing name[1,3] content[10,10] startTag[0,10]
        attributes: Attribute[4,7] name="foo" name[4,7]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br foo />
```

## prints {"mode":"minify"}: code

```
<br foo>
```

## prints {"mode":"copy"}: code

```
<br foo />
```
