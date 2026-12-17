## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,23] close[23,31|25,30] close[31,38|33,37] open[38,44|39,43] open[44,52|45,51] text[52,60] close[60,69|62,68] close[69,76|71,75] close[76,83|78,82] end=83
```

## parses: tree

```
Document[0,83]
  childNodes: Element[0,83] name="html" name[1,5] content[6,76] startTag[0,6] endTag[76,83]
    childNodes[0]: Element[6,31] name="head" name[7,11] content[12,31] startTag[6,12]
      childNodes: Element[12,31] name="style" name[13,18] content[19,23] startTag[12,19] endTag[23,31]
        childNodes: Text[19,23] value=".a{}"
    childNodes[1]: Element[38,83] name="body" name[39,43] content[44,83] startTag[38,44]
      childNodes: Element[44,69] name="script" name[45,51] content[52,60] startTag[44,52] endTag[60,69]
        childNodes: Text[52,60] value="var x=1;"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html
  ><head><style>.a{}</style></head
  ><body><script>var x=1;</script></body></html
>
```

## prints {"mode":"minify"}: code

```
<head><style>.a{}</style></head><body><script>var x=1;</script></body></html>
```

## prints {"mode":"copy"}: code

```
<html><head><style>.a{}</style></head><body><script>var x=1;</script></body></html>
```
