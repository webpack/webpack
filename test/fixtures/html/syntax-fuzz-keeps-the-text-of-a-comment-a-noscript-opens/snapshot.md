## tokenizes: tokens

```
open[0,10|1,9] error[27,27]:eof-in-comment comment[10,27|14,27|10,14]<!-- end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,27] name="noscript" name[1,9] content[10,27] startTag[0,10]
        childNodes: Comment[10,27] value="</noscript></"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag error[27,27]:eof-in-comment warning[27,27]:eof-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<noscript><!--</noscript></
```
