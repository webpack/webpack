## tokenizes: tokens

```
open[0,5|1,4] close[5,15|7,14] end=15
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
warning[0,5]:expected-doctype-but-got-start-tag warning[0,5]:unexpected-start-tag-ignored warning[5,15]:unexpected-end-tag
```

## parses {"options":{"fragmentContext":"caption"}}: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
```

## parses {"options":{"fragmentContext":"caption"}}: errors

```
warning[0,5]:unexpected-start-tag warning[5,15]:unexpected-end-tag
```

## prints {"mode":"copy"}: code

```
<col></caption>
```
