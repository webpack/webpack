## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] open[8,11|9,10] text[11,16] close[16,20|18,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="m"
      childNodes[1]: Element[8,20] name="i" name[9,10] content[11,16] startTag[8,11] endTag[16,20]
        childNodes: Text[11,16] value="after"
      childNodes[2]: Text[20,21] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>m</p><i>after</i>

```
