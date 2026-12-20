## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] comment[10,18|14,15|10,14]<!-- attr[24,28|29,31] open[18,32|19,23] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="a" name[1,2] content[3,10] startTag[0,3]
    attributes: Attribute[24,31] name="lang" value="en" name[24,28] value[29,31]
  childNodes[1]: Comment[10,18] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another warning[18,32]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<html lang="en"><a></a></html><!--c-->
```

## prints {"mode":"minify"}: code

```
<html lang=en><a></a></html>
```

## prints {"mode":"copy"}: code

```
<a></html><!--c--><html lang=en>
```
