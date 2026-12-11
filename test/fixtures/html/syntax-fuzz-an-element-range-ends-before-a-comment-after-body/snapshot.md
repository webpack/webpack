## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] comment[10,18|14,15|10,14]<!-- end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="a" name[1,2] content[3,10] startTag[0,3]
    childNodes[2]: Comment[10,18] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another
```

## prints {"mode":"beautify"}: code

```
<a></a></body><!--c-->
```

## prints {"mode":"minify"}: code

```
<a></a></body>
```

## prints {"mode":"copy"}: code

```
<a></body><!--c-->
```
