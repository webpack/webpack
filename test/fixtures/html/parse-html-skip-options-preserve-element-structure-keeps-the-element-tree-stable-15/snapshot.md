## tokenizes: tokens

```
open[0,10|1,9] text[10,11] open[11,18|12,17] close[18,29|20,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset><frame></frameset>
```

## prints {"mode":"copy"}: code

```
<frameset>x<frame></frameset>
```
