## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,12] close[12,19|14,18] open[19,23|20,22] text[23,24] close[24,29|26,28] close[29,35|31,34] open[35,38|36,37] text[38,39] close[39,43|41,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,35] name="div" name[1,4] content[5,29] startTag[0,5] endTag[29,35]
        childNodes[0]: Element[5,19] name="span" name[6,10] content[11,12] startTag[5,11] endTag[12,19]
          childNodes: Text[11,12] value="x"
        childNodes[1]: Element[19,29] name="em" name[20,22] content[23,24] startTag[19,23] endTag[24,29]
          childNodes: Text[23,24] value="y"
      childNodes[1]: Element[35,43] name="p" name[36,37] content[38,39] startTag[35,38] endTag[39,43]
        childNodes: Text[38,39] value="z"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><span>x</span><em>y</em></div><p>z</p>
```

## prints {"mode":"minify"}: code

```
<div><span>x</span><em>y</em></div><p>z
```
