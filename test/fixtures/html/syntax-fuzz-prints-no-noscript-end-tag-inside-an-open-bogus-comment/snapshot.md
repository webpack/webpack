## tokenizes: tokens

```
open[0,10|1,9] warning[10,12]:incorrectly-opened-comment comment[10,12|12,12|10,12]<! end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,12] name="noscript" name[1,9] content[10,12] startTag[0,10]
        childNodes: Comment[10,12]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,12]:incorrectly-opened-comment warning[12,12]:eof-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<noscript><!
```
