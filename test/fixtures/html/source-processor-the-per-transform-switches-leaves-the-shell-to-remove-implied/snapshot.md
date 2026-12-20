## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] open[35,41|36,40] open[41,44|42,43] text[44,45] close[45,49|47,48] close[49,56|51,55] close[56,63|58,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,63] name="html" name[1,5] content[6,56] startTag[0,6] endTag[56,63]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="t"
    childNodes[1]: Element[35,63] name="body" name[36,40] content[41,63] startTag[35,41]
      childNodes: Element[41,49] name="p" name[42,43] content[44,45] startTag[41,44] endTag[45,49]
        childNodes: Text[44,45] value="a"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><title>t</title></head><body><p>a</p></body></html>
```

## prints {"mode":"minify"}: code

```
<head><title>t</title></head><body><p>a</body></html>
```

## prints {"mode":"minify","transforms":{"removeOptionalTags":false}}: code

```
<head><title>t</title></head><body><p>a</p></body></html>
```
