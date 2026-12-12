## tokenizes: tokens

```
open[0,4|1,3] attr[8,18|20,28|19,20|28,29]" open[4,30|5,7] text[30,34] close[34,39|36,38] close[39,44|41,43] text[44,45] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[30,45] value="cell\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[4,30]:unexpected-start-tag-ignored warning[34,39]:unexpected-end-tag warning[39,44]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
cell

```

## prints {"print":"htmlMinify","as":"tbody"}: code

```
<tr><td background=cell.png>cell</tr>

```

## prints {"print":"htmlMinify","as":"template"}: code

```
<tr><td background=cell.png>cell</tr>

```

## prints {"mode":"copy"}: code

```
<tr><td background="cell.png">cell</td></tr>

```
