## tokenizes: tokens

```
open[0,10|1,9] error[15,15]:eof-in-comment comment[10,15|14,15|10,14]<!-- end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,15] name="noscript" name[1,9] content[10,15] startTag[0,10]
        childNodes: Comment[10,15] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag error[15,15]:eof-in-comment warning[15,15]:eof-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<noscript><!--a
```
