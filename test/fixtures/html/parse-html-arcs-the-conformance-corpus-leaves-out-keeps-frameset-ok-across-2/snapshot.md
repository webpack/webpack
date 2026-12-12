## tokenizes: tokens

```
open[0,5|1,4] warning[5,6]:unexpected-null-character text[5,6] close[6,12|8,11] open[12,22|13,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[12,22] name="frameset" name[13,21] content[22,22] startTag[12,22]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,6]:unexpected-null-character warning[5,6]:invalid-codepoint warning[12,22]:unexpected-start-tag warning[22,22]:eof-in-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset></frameset>
```

## prints {"mode":"copy"}: code

```
"<svg>\u0000</svg><frameset>"
```
