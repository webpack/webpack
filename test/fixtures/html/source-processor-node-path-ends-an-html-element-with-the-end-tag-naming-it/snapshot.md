## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,16|14,15] text[16,17] close[17,21|19,20] open[21,27|22,26] text[27,28] close[28,35|30,34] open[35,39|36,38] text[39,40] close[40,45|42,44] open[45,48|46,47] open[48,51|49,50] text[51,52] close[52,56|54,55] close[56,62|58,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,62] name="div" name[1,4] content[5,56] startTag[0,5] endTag[56,62]
        childNodes[0]: Element[5,13] name="b" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="b"
        childNodes[1]: Element[13,21] name="a" name[14,15] content[16,17] startTag[13,16] endTag[17,21]
          childNodes: Text[16,17] value="a"
        childNodes[2]: Element[21,35] name="span" name[22,26] content[27,28] startTag[21,27] endTag[28,35]
          childNodes: Text[27,28] value="s"
        childNodes[3]: Element[35,45] name="li" name[36,38] content[39,40] startTag[35,39] endTag[40,45]
          childNodes: Text[39,40] value="l"
        childNodes[4]: Element[45,56] name="p" name[46,47] content[48,52] startTag[45,48] endTag[52,56]
          childNodes: Element[48,52] name="b" name[49,50] content[51,52] startTag[48,51]
            childNodes: Text[51,52] value="z"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[52,56]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<div><b>b</b><a>a</a><span>s</span><li>l</li><p><b>z</b></p></div>
```

## prints {"mode":"minify"}: code

```
<div><b>b</b><a>a</a><span>s</span><li>l</li><p><b>z</b></div>
```

## prints {"mode":"copy"}: code

```
<div><b>b</b><a>a</a><span>s</span><li>l</li><p><b>z</p></div>
```
