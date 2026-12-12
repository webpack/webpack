## tokenizes: tokens

```
open[0,4|1,3] text[4,5] close[5,10|7,9] open[10,14|11,13] open[14,18|15,17] text[18,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[4,19] value="ab"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[5,10]:unexpected-end-tag warning[10,14]:unexpected-start-tag-ignored warning[14,18]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
ab
```

## prints {"mode":"copy"}: code

```
<td>a</td><tr><td>b
```
