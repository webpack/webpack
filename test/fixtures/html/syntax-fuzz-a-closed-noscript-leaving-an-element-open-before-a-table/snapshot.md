## tokenizes: tokens

```
open[0,8|1,6] open[8,18|9,17] open[18,22|19,21] close[22,33|24,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[8,33] name="noscript" name[9,17] content[18,22] startTag[8,18] endTag[22,33]
        childNodes: Element[18,33] name="ol" name[19,21] content[22,33] startTag[18,22]
      childNodes[1]: Element[0,33] name="table" name[1,6] content[8,33] startTag[0,8]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,18]:unexpected-start-tag-implies-table-voodoo warning[18,22]:unexpected-start-tag-implies-table-voodoo warning[22,33]:unexpected-end-tag-implies-table-voodoo warning[22,33]:unexpected-end-tag warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table ><noscript><ol></noscript>
```

## prints {"mode":"minify"}: code

```
<table><noscript><ol></noscript>
```
