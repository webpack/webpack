## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] comment[10,18|14,15|10,14]<!-- doctype[18,33|28,32|-1,-1|-1,-1] end=33
```

## parses: tree

```
Document[0,33]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="a" name[1,2] content[3,10] startTag[0,3]
  childNodes[1]: Comment[10,18] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another warning[18,33]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<a></a></html><!--c-->
```

## prints {"mode":"minify"}: code

```
<a></a></html>
```

## prints {"mode":"copy"}: code

```
<a></html><!--c--><!doctype html>
```
