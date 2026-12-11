## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] close[16,21|18,20] open[21,25|22,24] text[25,26] close[26,31|28,30] close[31,36|33,35] close[36,44|38,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="table" name[1,6] content[7,36] startTag[0,7] endTag[36,44]
        childNodes: Element[7,36] name="tbody" name[8,10] content[11,36]
          childNodes: Element[7,31] name="tr" name[8,10] content[11,31] startTag[7,11]
            childNodes[0]: Element[11,21] name="td" name[12,14] content[15,16] startTag[11,15] endTag[16,21]
              childNodes: Text[15,16] value="1"
            childNodes[1]: Element[21,31] name="td" name[22,24] content[25,26] startTag[21,25] endTag[26,31]
              childNodes: Text[25,26] value="2"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>1</td><td>2</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>1<td>2</table>
```
