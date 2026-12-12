## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] close[15,20|17,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="table" name[1,6] content[7,20] startTag[0,7]
        childNodes: Element[7,20] name="tbody" name[8,10] content[11,20]
          childNodes: Element[7,20] name="tr" name[8,10] content[11,20] startTag[7,11]
            childNodes: Element[11,20] name="td" name[12,14] content[15,20] startTag[11,15]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[15,20]:unexpected-end-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tr><td></td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td></table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td></th>
```
