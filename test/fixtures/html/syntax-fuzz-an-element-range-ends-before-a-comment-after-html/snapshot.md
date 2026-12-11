## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] warning[10,12]:incorrectly-opened-comment comment[10,12|12,12|10,12]<! end=12
```

## parses: tree

```
Document[0,12]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="a" name[1,2] content[3,10] startTag[0,3]
  childNodes[1]: Comment[10,12]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another warning[10,12]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
<a></a></html><!>
```

## prints {"mode":"minify"}: code

```
<a></a></html>
```

## prints {"mode":"copy"}: code

```
<a></html><!
```
