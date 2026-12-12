## tokenizes: tokens

```
open[0,10|1,9] doctype[10,25|20,24|-1,-1|-1,-1] attr[31,35|37,38|36,37|38,39]' open[25,40|26,30] open[40,47|41,46] close[47,58|49,57] doctype[58,73|68,72|-1,-1|-1,-1] attr[79,83|85,86|84,85|86,87]' open[73,88|74,78] close[88,95|90,94] doctype[95,110|105,109|-1,-1|-1,-1] attr[116,120|122,123|121,122|123,124]' open[110,125|111,115] end=125
```

## parses: tree

```
Document[0,125]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,47] name="frameset" name[1,9] content[10,47] startTag[0,10]
      childNodes: Element[40,47] name="frame" selfClosing name[41,46] content[47,47] startTag[40,47]
    attributes: Attribute[31,39] name="lang" value="a" name[31,35] value[37,38]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,25]:unexpected-doctype warning[25,40]:non-html-root warning[58,73]:unexpected-doctype warning[73,88]:non-html-root warning[95,110]:unexpected-doctype warning[110,125]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<html lang="a"><frameset><frame></frameset></html>
```

## prints {"mode":"minify"}: code

```
<html lang=a><frameset><frame></frameset></html>
```

## prints {"mode":"copy"}: code

```
<frameset><!DOCTYPE html><html lang='a'><frame></frameset><!DOCTYPE html><html lang='b'></html><!DOCTYPE html><html lang='c'>
```
