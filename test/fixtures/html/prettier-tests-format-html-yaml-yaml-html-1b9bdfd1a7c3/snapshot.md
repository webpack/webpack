## tokenizes: tokens

```
text[0,31] open[31,37|32,36] open[37,43|38,42] close[43,50|45,49] open[50,56|51,55] close[56,63|58,62] close[63,70|65,69] text[70,71] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,71] value="---\nhello:     world\n---\n\n\n\n\n\n\n\n"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-chars warning[31,37]:non-html-root warning[37,43]:unexpected-start-tag-ignored warning[43,50]:unexpected-end-tag warning[50,56]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
---
hello:     world
---







</body></html>
```

## prints {"mode":"copy"}: code

```
---
hello:     world
---






<html><head></head><body></body></html>

```
