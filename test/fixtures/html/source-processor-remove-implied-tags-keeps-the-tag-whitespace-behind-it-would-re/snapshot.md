## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] open[35,41|36,40] text[41,46] close[46,53|48,52] close[53,60|55,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,60] name="html" name[1,5] content[6,53] startTag[0,6] endTag[53,60]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="t"
    childNodes[1]: Element[35,60] name="body" name[36,40] content[41,60] startTag[35,41]
      childNodes: Text[41,46] value=" text"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><title>t</title></head><body> text</body></html>
```

## prints {"mode":"minify"}: code

```
<head><title>t</title></head><body> text</body></html>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<title>t</title><body> text
```
