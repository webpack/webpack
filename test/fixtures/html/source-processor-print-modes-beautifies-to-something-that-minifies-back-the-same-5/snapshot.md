## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,7] close[7,11|9,10] close[11,15|13,14] open[15,18|16,17] open[18,21|19,20] text[21,22] close[22,26|24,25] close[26,30|28,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[3,11] startTag[0,3] endTag[11,15]
        childNodes: Element[3,11] name="b" name[4,5] content[6,7] startTag[3,6] endTag[7,11]
          childNodes: Text[6,7] value="a"
      childNodes[1]: Element[15,30] name="p" name[16,17] content[18,26] startTag[15,18] endTag[26,30]
        childNodes: Element[18,26] name="b" name[19,20] content[21,22] startTag[18,21] endTag[22,26]
          childNodes: Text[21,22] value="b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><b>a</b></p><p><b>b</b></p>
```

## prints {"mode":"minify"}: code

```
<p><b>a</b><p><b>b</b>
```
