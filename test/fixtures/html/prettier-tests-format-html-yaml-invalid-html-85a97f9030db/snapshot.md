## tokenizes: tokens

```
text[0,68] open[68,74|69,73] open[74,80|75,79] close[80,87|82,86] open[87,93|88,92] close[93,100|95,99] close[100,107|102,106] text[107,108] end=108
```

## parses: tree

```
Document[0,108]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,108] value="---\n[\n    ! should NOT format !\nbecause: \nthis is INVALID yaml\n---\n\n\n"
```

## parses: errors

```
warning[0,68]:expected-doctype-but-got-chars warning[68,74]:non-html-root warning[74,80]:unexpected-start-tag-ignored warning[80,87]:unexpected-end-tag warning[87,93]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
---
[
    ! should NOT format !
because: 
this is INVALID yaml
---


</body></html>
```

## prints {"mode":"copy"}: code

```
---
[
    ! should NOT format !
because: 
this is INVALID yaml
---

<html><head></head><body></body></html>

```
