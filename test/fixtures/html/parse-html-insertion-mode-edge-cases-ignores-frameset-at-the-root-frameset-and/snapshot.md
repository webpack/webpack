## tokenizes: tokens

```
open[0,10|1,9] close[10,21|12,20] close[21,32|23,31] attr[38,42|44,45|43,44|45,46]' open[32,47|33,37] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="frameset" name[1,9] content[10,10] startTag[0,10]
    attributes: Attribute[38,46] name="lang" value="x" name[38,42] value[44,45]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[21,32]:unexpected-end-tag-after-frameset warning[32,47]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<html lang="x"><frameset></frameset></html>
```

## prints {"mode":"minify"}: code

```
<html lang=x><frameset></frameset></html>
```

## prints {"mode":"copy"}: code

```
<frameset></frameset></frameset><html lang='x'>
```
