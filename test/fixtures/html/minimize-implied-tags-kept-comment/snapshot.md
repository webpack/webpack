## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] open[35,41|36,40] comment[41,70|45,67|41,45]<!-- open[70,73|71,72] text[73,76] close[76,80|78,79] close[80,87|82,86] close[87,94|89,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes: Element[0,95] name="html" name[1,5] content[6,95] startTag[0,6]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="K"
    childNodes[1]: Element[35,95] name="body" name[36,40] content[41,95] startTag[35,41]
      childNodes[0]: Comment[41,70] value="#include file=\"a.html\""
      childNodes[1]: Element[70,80] name="p" name[71,72] content[73,76] startTag[70,73] endTag[76,80]
        childNodes: Text[73,76] value="ssi"
      childNodes[2]: Text[94,95] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html
  ><head><title>K</title></head
  ><body><!--#include file="a.html"--><p>ssi</p></body></html
>

```

## prints {"mode":"minify"}: code

```
<head><title>K</title></head><body><!--#include file="a.html"--><p>ssi</p>
</body></html>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<title>K</title><body><!--#include file="a.html"--><p>ssi</p>

```

## prints {"mode":"copy"}: code

```
<html><head><title>K</title></head><body><!--#include file="a.html"--><p>ssi</p></body></html>

```
