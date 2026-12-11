## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] close[10,16|12,15] text[16,22] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[5,22] startTag[0,5] endTag[22,28]
        childNodes[0]: Element[5,16] name="pre" name[6,9] content[10,10] startTag[5,10] endTag[10,16]
        childNodes[1]: Text[16,22] value="\nafter"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><pre></pre>
after</div>
```
