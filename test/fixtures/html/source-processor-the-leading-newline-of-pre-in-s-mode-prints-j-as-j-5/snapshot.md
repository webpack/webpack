## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,10] close[10,14|12,13] close[14,20|16,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="pre" name[1,4] content[5,14] startTag[0,5] endTag[14,20]
        childNodes: Element[5,14] name="b" name[6,7] content[8,10] startTag[5,8] endTag[10,14]
          childNodes: Text[8,10] value="\nx"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre><b>
x</b></pre>
```
