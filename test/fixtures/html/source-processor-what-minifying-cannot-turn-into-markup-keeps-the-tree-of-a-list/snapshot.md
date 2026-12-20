## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,19|16,18] open[19,23|20,22] open[23,27|24,26] text[27,28] close[28,33|30,32] close[33,38|35,37] open[38,42|39,41] text[42,43] close[43,48|45,47] close[48,53|50,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,53] name="ul" name[16,18] content[19,48] startTag[15,19] endTag[48,53]
        childNodes[0]: Element[19,38] name="li" name[20,22] content[23,33] startTag[19,23] endTag[33,38]
          childNodes: Element[23,33] name="dd" name[24,26] content[27,28] startTag[23,27] endTag[28,33]
            childNodes: Text[27,28] value="x"
        childNodes[1]: Element[38,48] name="li" name[39,41] content[42,43] startTag[38,42] endTag[43,48]
          childNodes: Text[42,43] value="y"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><ul><li><dd>x</dd></li><li>y</li></ul>
```

## prints {"mode":"minify"}: code

```
<!doctype html><ul><li><dd>x</dd><li>y</ul>
```
