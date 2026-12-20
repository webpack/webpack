## tokenizes: tokens

```
open[0,10|1,9] open[10,20|11,19] text[20,27] close[27,38|29,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,38] name="frameset" name[1,9] content[10,38] startTag[0,10]
      childNodes: Element[20,27] name="frame" selfClosing name[21,26] content[27,27] startTag[20,27]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,20]:unexpected-start-tag-in-frameset warning[27,38]:unexpected-end-tag-in-frameset warning[38,38]:eof-in-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset><frame></frameset>
```

## prints {"mode":"copy"}: code

```
<frameset><textarea><frame></textarea>
```
