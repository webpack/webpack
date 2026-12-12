## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] close[11,16|13,15] open[16,20|17,19] text[20,21] close[21,26|23,25] close[26,31|28,30] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="b"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[11,16]:unexpected-end-tag-in-table-row
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>b</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>b</table>
```

## prints {"mode":"copy"}: code

```
<table><tr></td><td>b</td></tr></table>
```
