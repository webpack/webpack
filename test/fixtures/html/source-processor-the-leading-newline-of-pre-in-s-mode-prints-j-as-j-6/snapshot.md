## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] close[8,12|10,11] text[12,14] close[14,20|16,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="pre" name[1,4] content[5,14] startTag[0,5] endTag[14,20]
        childNodes[0]: Element[5,12] name="b" name[6,7] content[8,8] startTag[5,8] endTag[8,12]
        childNodes[1]: Text[12,14] value="\nx"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre><b></b>
x</pre>
```
