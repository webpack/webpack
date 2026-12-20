## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,12] close[12,19|14,18] close[19,25|21,24] open[25,31|26,30] close[31,38|33,37] text[38,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="pre" name[1,4] content[5,19] startTag[0,5] endTag[19,25]
        childNodes: Element[5,19] name="code" name[6,10] content[11,12] startTag[5,11] endTag[12,19]
          childNodes: Text[11,12] value="a"
      childNodes[1]: Element[25,38] name="span" name[26,30] content[31,31] startTag[25,31] endTag[31,38]
      childNodes[2]: Text[38,39] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre><code>a</code></pre><span></span>

```
