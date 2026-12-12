## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,19|16,18] open[19,23|20,22] open[23,26|24,25] text[26,27] close[27,31|29,30] close[31,36|33,35] open[36,40|37,39] open[40,43|41,42] text[43,44] close[44,48|46,47] close[48,53|50,52] close[53,58|55,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,58] name="ul" name[16,18] content[19,53] startTag[15,19] endTag[53,58]
        childNodes[0]: Element[19,36] name="li" name[20,22] content[23,31] startTag[19,23] endTag[31,36]
          childNodes: Element[23,31] name="p" name[24,25] content[26,27] startTag[23,26] endTag[27,31]
            childNodes: Text[26,27] value="a"
        childNodes[1]: Element[36,53] name="li" name[37,39] content[40,48] startTag[36,40] endTag[48,53]
          childNodes: Element[40,48] name="p" name[41,42] content[43,44] startTag[40,43] endTag[44,48]
            childNodes: Text[43,44] value="b"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><ul><li><p>a</p></li><li><p>b</p></li></ul>
```

## prints {"mode":"minify"}: code

```
<!doctype html><ul><li><p>a<li><p>b</ul>
```
