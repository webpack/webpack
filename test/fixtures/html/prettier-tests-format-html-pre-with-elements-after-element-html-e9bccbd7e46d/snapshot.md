## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,12|8,11] open[12,18|13,17] close[18,25|20,24] close[25,31|27,30] text[31,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="p" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,31] name="pre" name[8,11] content[12,25] startTag[7,12] endTag[25,31]
        childNodes: Element[12,25] name="code" name[13,17] content[18,18] startTag[12,18] endTag[18,25]
      childNodes[2]: Text[31,32] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p></p><pre><code></code></pre>

```

## prints {"mode":"minify"}: code

```
<p><pre><code></code></pre>

```
