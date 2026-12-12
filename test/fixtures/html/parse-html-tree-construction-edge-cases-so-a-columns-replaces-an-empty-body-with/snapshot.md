## tokenizes: tokens

```
open[0,5|1,4] attr[15,19|21,22|20,21|22,23]" open[5,24|6,14] text[24,25] attr[35,39|41,42|40,41|42,43]" open[25,44|26,34] open[44,51|45,50] close[51,62|53,61] close[62,73|64,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[5,62] name="frameset" name[6,14] content[24,51] startTag[5,24] endTag[51,62]
      attributes: Attribute[15,23] name="rows" value="1" name[15,19] value[21,22]
      childNodes[0]: Text[24,25] value=" "
      childNodes[1]: Element[25,51] name="frameset" name[26,34] content[44,51] startTag[25,44]
        attributes: Attribute[35,43] name="cols" value="2" name[35,39] value[41,42]
        childNodes: Element[44,51] name="frame" selfClosing name[45,50] content[51,51] startTag[44,51]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,24]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<frameset rows="1"> <frameset cols="2"><frame></frameset></frameset>
```

## prints {"mode":"minify"}: code

```
<frameset rows=1> <frameset cols=2><frame></frameset></frameset>
```

## prints {"mode":"copy"}: code

```
<div><frameset rows="1"> <frameset cols="2"><frame></frameset></frameset>
```
