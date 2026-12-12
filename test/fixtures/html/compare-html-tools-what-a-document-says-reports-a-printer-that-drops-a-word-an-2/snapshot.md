## tokenizes: tokens

```
open[0,3|1,2] text[3,7] close[7,11|9,10] open[11,14|12,13] text[14,15] close[15,19|17,18] open[19,26|20,25] text[26,39] close[39,47|41,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="p" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
        childNodes: Text[3,7] value="one "
      childNodes[1]: Element[11,19] name="b" name[12,13] content[14,15] startTag[11,14] endTag[15,19]
        childNodes: Text[14,15] value="x"
      childNodes[2]: Element[19,47] name="style" name[20,25] content[26,39] startTag[19,26] endTag[39,47]
        childNodes: Text[26,39] value=".a{color:red}"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>one </p><b>x</b><style>.a{color:red}</style>
```
