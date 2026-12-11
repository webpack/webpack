## tokenizes: tokens

```
open[0,3|1,2] text[3,10] close[10,14|12,13] open[14,17|15,16] text[17,18] close[18,22|20,21] open[22,29|23,28] text[29,42] close[42,50|44,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes: Text[3,10] value="one two"
      childNodes[1]: Element[14,22] name="b" name[15,16] content[17,18] startTag[14,17] endTag[18,22]
        childNodes: Text[17,18] value="x"
      childNodes[2]: Element[22,50] name="style" name[23,28] content[29,42] startTag[22,29] endTag[42,50]
        childNodes: Text[29,42] value=".a{color:red}"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>one two</p><b>x</b><style>.a{color:red}</style>
```
