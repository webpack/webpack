## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,10|8,9] text[10,11] close[11,15|13,14] open[15,22|16,21] open[22,26|23,25] close[26,31|28,30] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,15] name="a" name[8,9] content[10,11] startTag[7,10] endTag[11,15]
        childNodes: Text[10,11] value="0"
      childNodes[2]: Element[15,39] name="table" name[16,21] content[22,31] startTag[15,22] endTag[31,39]
        childNodes: Element[22,31] name="tbody" name[23,25] content[26,31]
          childNodes: Element[22,26] name="tr" name[23,25] content[26,26] startTag[22,26]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a></a><a>0</a><table><tr></tr></table>
```

## prints {"mode":"minify"}: code

```
<a></a><a>0</a><table><tr></table>
```
