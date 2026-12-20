## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,18|15,17] open[18,22|19,21] text[22,23] close[23,31|25,30] text[31,32] open[32,39|33,38] open[39,43|40,42] open[43,47|44,46] text[47,48] close[48,56|50,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="table" name[1,6] content[7,48] startTag[0,7] endTag[48,56]
        childNodes[0]: Element[7,31] name="thead" name[8,13] content[14,23] startTag[7,14] endTag[23,31]
          childNodes: Element[14,31] name="tr" name[15,17] content[18,31] startTag[14,18]
            childNodes: Element[18,31] name="th" name[19,21] content[22,31] startTag[18,22]
              childNodes: Text[22,23] value="h"
        childNodes[1]: Text[31,32] value="\n"
        childNodes[2]: Element[32,56] name="tbody" name[33,38] content[39,56] startTag[32,39]
          childNodes: Element[39,56] name="tr" name[40,42] content[43,56] startTag[39,43]
            childNodes: Element[43,56] name="td" name[44,46] content[47,56] startTag[43,47]
              childNodes: Text[47,48] value="d"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><thead><tr><th>h</th></tr></thead>
<tbody><tr><td>d</td></tr></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><thead><tr><th>h</thead>
<tr><td>d</table>
```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<table><thead><tr><th>h<tbody><tr><td>d</table>
```

## prints {"mode":"copy"}: code

```
<table><thead><tr><th>h</thead>
<tbody><tr><td>d</table>
```
