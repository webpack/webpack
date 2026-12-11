## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] close[11,18|13,17] text[18,23] close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="pre" name[1,4] content[5,23] startTag[0,5] endTag[23,29]
        childNodes[0]: Element[5,18] name="span" name[6,10] content[11,11] startTag[5,11] endTag[11,18]
        childNodes[1]: Text[18,23] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre><span></span>
keep</pre>
```
