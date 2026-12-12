## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,17] open[17,21|18,20] open[21,25|22,24] text[25,26] close[26,34|28,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Element[7,17] name="caption" name[8,15] content[16,17] startTag[7,16]
          childNodes: Text[16,17] value="a"
        childNodes[1]: Element[17,34] name="tbody" name[18,20] content[21,34]
          childNodes: Element[17,34] name="tr" name[18,20] content[21,34] startTag[17,21]
            childNodes: Element[21,34] name="td" name[22,24] content[25,34] startTag[21,25]
              childNodes: Text[25,26] value="b"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><caption>a</caption><tr><td>b</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><caption>a<tr><td>b</table>
```

## prints {"mode":"copy"}: code

```
<table><caption>a<tr><td>b</table>
```
