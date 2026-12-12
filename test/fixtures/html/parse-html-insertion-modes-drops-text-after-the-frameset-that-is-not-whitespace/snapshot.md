## tokenizes: tokens

```
open[0,10|1,9] close[10,21|12,20] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="frameset" name[1,9] content[10,10] startTag[0,10]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[21,22]:unexpected-char-after-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset></frameset>
```

## prints {"mode":"copy"}: code

```
<frameset></frameset>x
```
