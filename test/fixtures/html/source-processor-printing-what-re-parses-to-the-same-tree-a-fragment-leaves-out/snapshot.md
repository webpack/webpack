## tokenizes: tokens

```
open[0,10|1,9] open[10,15|11,14] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[0,10]:unexpected-start-tag-ignored warning[10,15]:unexpected-start-tag-ignored
```

## prints {"mode":"minify","fragmentContext":"table"}: code

```
<col>
```

## prints {"mode":"copy"}: code

```
<colgroup><col>
```
