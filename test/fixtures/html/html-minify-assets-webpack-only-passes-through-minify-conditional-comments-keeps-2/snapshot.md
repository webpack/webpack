## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] close[14,19|16,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[8,9] value="a"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[4,8]:unexpected-start-tag-ignored warning[9,14]:unexpected-end-tag warning[14,19]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
a
```

## prints {"mode":"copy"}: code

```
<tr><td>a</td></tr>
```
