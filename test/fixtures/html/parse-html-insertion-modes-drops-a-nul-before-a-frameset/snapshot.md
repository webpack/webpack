## tokenizes: tokens

```
open[0,6|1,5] warning[6,7]:unexpected-null-character text[6,7] open[7,17|8,16] close[17,28|19,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,28] name="html" name[1,5] content[6,28] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[7,17] name="frameset" name[8,16] content[17,17] startTag[7,17]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,7]:unexpected-null-character warning[6,7]:invalid-codepoint warning[7,17]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><frameset></frameset></html>
```

## prints {"mode":"minify"}: code

```
<frameset></frameset>
```

## prints {"mode":"copy"}: code

```
"<html>\u0000<frameset></frameset>"
```
