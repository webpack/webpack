## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] comment[35,43|39,40|35,39]<!-- open[43,49|44,48] text[49,50] close[50,57|52,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,57] name="html" name[1,5] content[6,57] startTag[0,6]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="t"
    childNodes[1]: Comment[35,43] value="c"
    childNodes[2]: Element[43,57] name="body" name[44,48] content[49,50] startTag[43,49] endTag[50,57]
      childNodes: Text[49,50] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><title>t</title></head><!--c--><body>x</body></html>
```

## prints {"mode":"minify"}: code

```
<head><title>t</title></head><body>x</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<title>t</title>x
```

## prints {"mode":"copy"}: code

```
<html><head><title>t</title></head><!--c--><body>x</body>
```
