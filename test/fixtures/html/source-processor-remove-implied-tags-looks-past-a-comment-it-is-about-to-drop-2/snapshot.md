## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] comment[35,60|39,57|35,39]<!-- text[60,61] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,61] name="html" name[1,5] content[6,61] startTag[0,6]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="t"
    childNodes[1]: Comment[35,60] value="[if IE]>i<![endif]"
    childNodes[2]: Element[0,0] name="body"
      childNodes: Text[60,61] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><title>t</title></head><!--[if IE]>i<![endif]-->x</html>
```

## prints {"mode":"minify"}: code

```
<head><title>t</title></head><!--[if IE]>i<![endif]-->x
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<title>t</title></head><!--[if IE]>i<![endif]-->x
```

## prints {"mode":"copy"}: code

```
<html><head><title>t</title></head><!--[if IE]>i<![endif]-->x
```
